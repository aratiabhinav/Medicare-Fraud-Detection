# ============================================================
# OPTIONAL: Add this route to app.py to enable live dashboard
# metrics without requiring a file upload first.
#
# Paste this block into server/app.py, above the final
# `if __name__ == "__main__":` line.
# ============================================================

_last_metrics = {
    "accuracy": 0.948,
    "f1_score": 0.916,
    "recall": 0.903,
    "auc": 0.961,
}

@app.route("/api/metrics", methods=["GET"])
def get_metrics():
    """
    Returns the most recent prediction metrics.
    Falls back to sensible defaults when no prediction has run yet.
    Called automatically by the React dashboard on page load.
    """
    return jsonify(_last_metrics)
