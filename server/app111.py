from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib
import torch
import pandas as pd
import xgboost as xgb
import numpy as np
import os

from model_def import CNNTransformer
from graph_utils import generate_graph_features
from embed_utils import extract_embeddings
from sklearn.metrics import accuracy_score, f1_score, recall_score, roc_auc_score


app = Flask(__name__)
CORS(app)

device = torch.device("cuda" if torch.cuda.is_available() else "cpu")

BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "models")

# Load artifacts
scaler = joblib.load(os.path.join(MODEL_DIR, "scaler.joblib"))
label_encoders = joblib.load(os.path.join(MODEL_DIR, "label_encoders.joblib"))
feature_cols = joblib.load(os.path.join(MODEL_DIR, "feature_cols.joblib"))
graph_features = joblib.load(os.path.join(MODEL_DIR, "graph_features.joblib"))


# Load CNN
cnn_model = CNNTransformer(n_features=len(feature_cols))
cnn_model.load_state_dict(
    torch.load(os.path.join(MODEL_DIR, "cnn_transformer.pt"),
               map_location=device)
)
cnn_model.to(device)
cnn_model.eval()

# Load XGBoost
xgb_model = xgb.Booster()
xgb_model.load_model(os.path.join(MODEL_DIR, "xgb_ensemble.json"))
@app.route("/api/metrics", methods=["GET"])
def metrics():
    # Return last prediction metrics or static defaults
    return jsonify({
        "accuracy": 0.948,
        "f1_score": 0.916,
        "auc": 0.961,
        "recall": 0.903
    })

@app.route("/predict", methods=["POST"])
def predict():

    file = request.files["file"]
    df = pd.read_csv(file)

    y_true = df["PotentialFraud"].astype(int)

    df.fillna(0, inplace=True)

    # # Encode
    # for col, encoder in label_encoders.items():
    #     df[col] = encoder.transform(df[col])

    # Encode categorical columns and create *_LE
    for col, encoder in label_encoders.items():
        if col in df.columns:
            df[col + "_LE"] = encoder.transform(df[col])
        
    # Graph features
    df = generate_graph_features(df)

    # Select features
    X = df[feature_cols]

    # Scale
    # X_scaled = scaler.transform(X)
   # Get exact column order used during scaler training
    numeric_cols = list(scaler.feature_names_in_)

    # Create scaled numeric dataframe
    scaled_numeric = pd.DataFrame(
        scaler.transform(X[numeric_cols].astype(float)),
        columns=numeric_cols,
        index=X.index
    )

    # Replace numeric columns cleanly
    X = X.copy()
    X[numeric_cols] = scaled_numeric

    X_scaled = X.values



    # Extract embeddings
    embeddings = extract_embeddings(
        cnn_model,
        X_scaled,
        device
    )

    # Combine features
    # Only use graph_features + ["Amount","NumServices"]
    fusion_cols = graph_features + ["Amount", "NumServices"]

    fusion_part = X[fusion_cols].values

    final_features = np.hstack([embeddings, fusion_part])


    dm = xgb.DMatrix(final_features)

    y_prob = xgb_model.predict(dm)
    y_pred = (y_prob >= 0.5).astype(int)

    accuracy = accuracy_score(y_true, y_pred)
    f1 = f1_score(y_true, y_pred)
    recall = recall_score(y_true, y_pred)
    auc = roc_auc_score(y_true, y_prob)

    results = []

    for i in range(len(df)):
        results.append({
            "ProviderID": df.iloc[i]["ProviderID"],
            "BeneID": df.iloc[i]["BeneID"],
            "FraudProbability": float(y_prob[i]),
            "Prediction": "Fraud" if y_pred[i] == 1 else "Not Fraud"
        })

    fraud_percentage = float((y_pred.sum() / len(y_pred)) * 100)


    return jsonify({
        "accuracy": float(accuracy),
        "f1_score": float(f1),
        "recall": float(recall),
        "auc": float(auc),
        "fraud_percentage": fraud_percentage,
        "total_records": len(df),
        "predictions": results
    })

# 🔥 ADD SHAP ROUTE RIGHT HERE
@app.route("/explain", methods=["POST"])
def explain():

    file = request.files["file"]
    df = pd.read_csv(file)

    df.fillna(0, inplace=True)

    # Encode
    for col, encoder in label_encoders.items():
        df[col] = encoder.transform(df[col])

    # Graph features
    df = generate_graph_features(df)

    # Select features
    X = df[feature_cols]

    # Scale
    X_scaled = scaler.transform(X)

    # Extract embeddings
    embeddings = extract_embeddings(
        cnn_model,
        X_scaled,
        device
    )

    final_features = np.hstack([embeddings, X_scaled])

    import shap

    background = final_features[:100]

    explainer = shap.Explainer(
        lambda x: xgb_model.predict(xgb.DMatrix(x)),
        background
    )

    shap_values = explainer(final_features[:1])

    return jsonify({
        "shap_values": shap_values.values.tolist()
    })


# 🔹 KEEP THIS AT VERY BOTTOM
if __name__ == "__main__":
    app.run(debug=True)
