# MediGuard AI — Medicare Fraud Detection

MERN-style monorepo: React frontend (Vite) + Flask backend.

```
mern-project/
├── client/     React + Vite + Tailwind + shadcn/ui frontend
└── server/     Flask ML backend (CNN · Transformer · XGBoost)
```

## Quick Start

### 1. Start the backend
```bash
cd server
pip install -r requirements.txt
python app.py
# → http://127.0.0.1:5000
```

### 2. Start the frontend
```bash
cd client
npm install
npm run dev
# → http://localhost:5173
```

Vite's proxy automatically forwards `/predict`, `/api`, and `/explain`
to Flask on port 5000 — no CORS configuration needed in development.

## Environment Variables

| Variable | Default | Description |
|---|---|---|
| `VITE_API_BASE_URL` | `""` (empty) | Backend base URL. Leave empty in dev to use Vite proxy. Set to `https://your-backend.com` in production. |

## API Endpoints

| Method | Path | Description |
|---|---|---|
| `POST` | `/predict` | Upload CSV → predictions + metrics |
| `POST` | `/explain` | Upload CSV → SHAP explanation values |
| `GET` | `/api/metrics` | *(optional — see server/api_metrics_patch.py)* Live metrics |

## Adding `/api/metrics` to the backend

The dashboard calls `GET /api/metrics` on load to display live metrics
without requiring a file upload. The backend doesn't expose this yet —
see `server/api_metrics_patch.py` for the 10-line addition needed.

## Response Field Mapping

The frontend's `AnalysisContext.js` maps backend fields automatically:

| Backend field | Frontend field |
|---|---|
| `BeneID` | `id` (Claim ID column) |
| `ProviderID` | `provider` (Provider column) |
| `FraudProbability` | `score` (Score column) |
| `Prediction` | `label` ("Fraud" / "Non-Fraud") |
| `accuracy` | `metrics.accuracy` |
| `f1_score` | `metrics.f1` |
| `auc` | `metrics.auc` |
| `total_records` | `analytics.recordsProcessed` |

## Production Build

```bash
cd client
npm run build
# Output in client/dist/ — serve with nginx or any static host
```

Set `VITE_API_BASE_URL=https://your-flask-backend.com` in `client/.env`
before building for production.
