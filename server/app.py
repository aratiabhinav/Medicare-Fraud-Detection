from flask import Flask, request, jsonify
from flask_cors import CORS
import joblib, torch, torch.nn as nn, pandas as pd, xgboost as xgb, numpy as np, os, networkx as nx
app = Flask(__name__)
CORS(app)
device = torch.device("cuda" if torch.cuda.is_available() else "cpu")
BASE_DIR = os.path.dirname(os.path.abspath(__file__))
MODEL_DIR = os.path.join(BASE_DIR, "models")
class CNNTransformerEmb(nn.Module):
    def __init__(self, n_features, emb_dim=128, n_heads=4, n_layers=2, dropout=0.1):
        super().__init__()
        self.conv1 = nn.Conv1d(1, 16, 3, padding=1)
        self.conv2 = nn.Conv1d(16, 32, 3, padding=1)
        self.input_proj = nn.Linear(32, emb_dim)
        encoder_layer = nn.TransformerEncoderLayer(d_model=emb_dim, nhead=n_heads, dropout=dropout, batch_first=True)
        self.transformer = nn.TransformerEncoder(encoder_layer, num_layers=n_layers)
        self.classifier = nn.Sequential(nn.Linear(emb_dim, 64), nn.ReLU(), nn.Dropout(dropout), nn.Linear(64, 1))
    def forward(self, x):
        x = x.unsqueeze(1)
        x = torch.relu(self.conv1(x))
        x = self.conv2(x)
        x = x.permute(0, 2, 1)
        x = self.input_proj(x)
        x = x.permute(1, 0, 2)
        x = self.transformer(x)
        return x.mean(dim=0)
def extract_embeddings(model, X_arr, device):
    model.eval()
    with torch.no_grad():
        return model(torch.tensor(X_arr, dtype=torch.float32).to(device)).cpu().numpy()
scaler = joblib.load(os.path.join(MODEL_DIR, "scaler.joblib"))
label_encoders = joblib.load(os.path.join(MODEL_DIR, "label_encoders.joblib"))
feature_cols = joblib.load(os.path.join(MODEL_DIR, "feature_cols.joblib"))
graph_features = joblib.load(os.path.join(MODEL_DIR, "graph_features.joblib"))
cnn_model = CNNTransformerEmb(n_features=len(feature_cols))
cnn_model.load_state_dict(torch.load(os.path.join(MODEL_DIR, "cnn_transformer_emb.pt"), map_location=device), strict=False)
cnn_model.to(device).eval()
xgb_model = xgb.Booster()
xgb_model.load_model(os.path.join(MODEL_DIR, "xgb_ensemble.json"))
def _build_features(df):
    df = df.copy()
    df.fillna(0, inplace=True)
    for col, encoder in label_encoders.items():
        if col in df.columns:
            df[col + "_LE"] = df[col].astype(str).apply(lambda x: encoder.transform([x])[0] if x in encoder.classes_ else 0)
    pid_col = "PatientID" if "PatientID" in df.columns else "BeneID"
    if "ProviderID" not in df.columns: df["ProviderID"] = range(len(df))
    if pid_col not in df.columns: df[pid_col] = range(len(df))
    if "Amount" not in df.columns: df["Amount"] = 0
    pg = df.groupby("ProviderID")["Amount"]
    df["provider_mean"] = df["ProviderID"].map(pg.mean())
    df["provider_median"] = df["ProviderID"].map(pg.median())
    df["provider_count"] = df["ProviderID"].map(pg.count())
    ag = df.groupby(pid_col)["Amount"]
    df["patient_mean"] = df[pid_col].map(ag.mean())
    df["patient_median"] = df[pid_col].map(ag.median())
    df["patient_count"] = df[pid_col].map(ag.count())
    df.fillna(0, inplace=True)
    G = nx.Graph()
    for _, row in df.iterrows():
        pid = str(row[pid_col]); prid = str(row["ProviderID"])
        G.add_edge("p_"+pid, "r_"+prid)
        sc = str(row.get("ServiceCode", ""))
        if sc and sc not in ("0","nan"): G.add_edge("r_"+prid, "s_"+sc)
    deg = dict(G.degree()); cl = nx.clustering(G)
    df["patient_degree"] = df[pid_col].apply(lambda x: deg.get("p_"+str(x), 0))
    df["provider_degree"] = df["ProviderID"].apply(lambda x: deg.get("r_"+str(x), 0))
    df["provider_clustering"] = df["ProviderID"].apply(lambda x: cl.get("r_"+str(x), 0))
    if "PotentialFraud" in df.columns:
        pf = df.groupby("ProviderID")["PotentialFraud"].mean()
        df["provider_fraud_rate"] = df["ProviderID"].map(pf).fillna(0)
    else:
        df["provider_fraud_rate"] = 0.0
    for col in feature_cols:
        if col not in df.columns: df[col] = 0
    X = df[feature_cols].copy()
    nc = list(scaler.feature_names_in_)
    X[nc] = scaler.transform(X[nc].astype(float))
    return X.values, X
@app.route("/predict", methods=["POST"])
def predict():
    from sklearn.metrics import accuracy_score, f1_score, recall_score, roc_auc_score
    import traceback
    try:
        df = pd.read_csv(request.files["file"])
        has_labels = "PotentialFraud" in df.columns
        y_true = df["PotentialFraud"].astype(int) if has_labels else None
        X_arr, X_df = _build_features(df)
        emb = extract_embeddings(cnn_model, X_arr, device)
        fc = graph_features + ["Amount", "NumServices"]
        ff = np.hstack([emb, X_df[fc].values])
        y_prob = xgb_model.predict(xgb.DMatrix(ff))
        y_pred = (y_prob >= 0.5).astype(int)
        results = [{"ProviderID": str(df.iloc[i].get("ProviderID", i)),
                    "BeneID": str(df.iloc[i].get("BeneID", df.iloc[i].get("PatientID", i))),
                    "FraudProbability": float(y_prob[i]),
                    "Prediction": "Fraud" if int(y_pred[i]) == 1 else "Not Fraud"} for i in range(len(df))]
        resp = {"fraud_percentage": float(y_pred.sum()/len(y_pred)*100), "total_records": int(len(df)), "predictions": results}
        if has_labels:
            resp["accuracy"] = float(accuracy_score(y_true, y_pred))
            resp["f1_score"] = float(f1_score(y_true, y_pred))
            resp["recall"] = float(recall_score(y_true, y_pred))
            resp["auc"] = float(roc_auc_score(y_true, y_prob))
        return __import__("flask").jsonify(resp)
    except Exception as e:
        return __import__("flask").jsonify({"error": str(e), "detail": traceback.format_exc()}), 500
@app.route("/explain", methods=["POST"])
def explain():
    import shap, traceback
    try:
        df = pd.read_csv(request.files["file"])
        X_arr, X_df = _build_features(df)
        emb = extract_embeddings(cnn_model, X_arr, device)
        fc = graph_features + ["Amount", "NumServices"]
        ff = np.hstack([emb, X_df[fc].values])
        explainer = shap.Explainer(lambda x: xgb_model.predict(xgb.DMatrix(x)), ff[:100])
        sv = explainer(ff[:1])
        return __import__("flask").jsonify({"shap_values": sv.values.tolist()})
    except Exception as e:
        return __import__("flask").jsonify({"error": str(e), "detail": traceback.format_exc()}), 500
if __name__ == "__main__":
    app.run(debug=True)
