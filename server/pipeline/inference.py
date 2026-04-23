import joblib
import numpy as np
from xgboost import XGBClassifier

from .preprocess import preprocess
from .cnn_transformer import get_cnn_transformer_features
from .gnn import build_graph, get_gnn_features

# Load models
scaler = joblib.load("models/scaler.joblib")

xgb_model = XGBClassifier()
xgb_model.load_model("models/xgb_model.json")


def run_pipeline(df):
    df = preprocess(df)

    scaled = scaler.transform(df)

    cnn_features = get_cnn_transformer_features(df)

    graph = build_graph(df)
    gnn_features = get_gnn_features(graph)

    final_input = np.hstack([scaled, cnn_features, gnn_features])

    probs = xgb_model.predict_proba(final_input)[:, 1]
    preds = (probs > 0.6).astype(int)

    return probs, preds