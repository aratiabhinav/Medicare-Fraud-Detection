import { jsx as _jsx } from "react/jsx-runtime";
import { createContext, useCallback, useContext, useMemo, useState } from "react";
import { demoAnalysis } from "@/data/medicare";

const AnalysisContext = createContext(undefined);

// In development: VITE_API_BASE_URL is empty → Vite proxy handles /predict and /api → Flask :5000
// In production: set VITE_API_BASE_URL=https://your-backend.com in .env
const API_BASE = import.meta.env.VITE_API_BASE_URL ?? "";

const percent = (value, fallback) => {
    if (typeof value !== "number" || Number.isNaN(value)) return fallback;
    return value <= 1 ? Number((value * 100).toFixed(1)) : Number(value.toFixed(1));
};

const normalizeMetrics = (source, fallback) => ({
    accuracy: percent(source?.accuracy, fallback.accuracy),
    f1: percent(source?.f1 ?? source?.f1_score, fallback.f1),
    auc: percent(source?.auc ?? source?.auc_roc, fallback.auc),
});

// Maps backend response fields to frontend shape
// Backend returns: { ProviderID, BeneID, FraudProbability, Prediction }
const normalizePredictions = (items, fallback) => {
    if (!Array.isArray(items) || items.length === 0) return fallback;
    return items.map((entry, index) => {
        const row = entry && typeof entry === "object" ? entry : {};

        // FraudProbability is the primary score field from backend

        const id = String(row.id ?? row.BeneID ?? row.claim_id ?? `MC-${2000 + index}`);
        const provider = String(row.provider ?? row.ProviderID ?? `Provider ${index + 1}`);
        const scoreValue = typeof row.FraudProbability === "number"
                        ? row.FraudProbability
                        : typeof row.score === "number" ? row.score : 0;




        // const scoreValue =
        //     typeof row.FraudProbability === "number"
        //         ? row.FraudProbability
        //         : typeof row.score === "number"
        //         ? row.score
        //         : typeof row.probability === "number"
        //         ? row.probability
        //         : typeof row.prediction_score === "number"
        //         ? row.prediction_score
        //         : fallback[index % fallback.length]?.score ?? 0;

        // Prediction field from backend is "Fraud" or "Not Fraud"
        const predictionStr = String(
            row.Prediction ?? row.label ?? row.prediction ?? row.class ?? ""
        ).toLowerCase();
        // FIX: "Not Fraud" also contains "fraud", so check for "not" first.
        // Use the backend Prediction string as the authoritative source;
        // only fall back to the score threshold when no string is present.
        const label = predictionStr.includes("not")
            ? "Non-Fraud"
            : predictionStr.includes("fraud")
            ? "Fraud"
            : scoreValue >= 0.5
            ? "Fraud"
            : "Non-Fraud";

        return {
            // BeneID is the claim/beneficiary identifier
            id: String(
                row.BeneID ?? row.id ?? row.claim_id ?? row.claimId ?? `MC-${2000 + index}`
            ),
            // ProviderID is the provider identifier
            provider: String(
                row.ProviderID ?? row.provider ?? row.provider_name ?? row.npi ?? `Provider ${index + 1}`
            ),
            claimType: String(
                row.claimType ?? row.claim_type ?? row.type ??
                fallback[index % fallback.length]?.claimType ?? "Claim"
            ),
            region: String(
                row.region ?? row.state ?? row.location ??
                fallback[index % fallback.length]?.region ?? "Unknown"
            ),
            score: Number(scoreValue.toFixed(2)),
            label,
        };
    });
};

const buildTrendPoint = (metrics) => ({
    time: new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit" }),
    accuracy: metrics.accuracy,
    f1: metrics.f1,
    auc: metrics.auc,
});

const buildAnalytics = (partial, fallback, fileName) => ({
    modelStatus: String(partial?.modelStatus ?? partial?.status ?? fallback.modelStatus),
    dataset: String(partial?.dataset ?? fileName ?? fallback.dataset),
    recordsProcessed: Number(
        partial?.recordsProcessed ?? partial?.total_records ?? partial?.rows ?? fallback.recordsProcessed
    ),
    trainingWindow: String(
        partial?.trainingWindow ?? partial?.training_info ?? fallback.trainingWindow
    ),
    lastTrained: String(partial?.lastTrained ?? partial?.last_updated ?? fallback.lastTrained),
});

export const AnalysisProvider = ({ children }) => {
    const [analysis, setAnalysis] = useState(demoAnalysis);
    const [loading, setLoading] = useState(false);
    const [error, setError] = useState(null);
    const [successMessage, setSuccessMessage] = useState(null);
    const [selectedFileName, setSelectedFileName] = useState(null);

    const clearFeedback = useCallback(() => {
        setError(null);
        setSuccessMessage(null);
    }, []);

    // Fetches /api/metrics — backend doesn't expose this endpoint yet.
    // Silently fails so the dashboard stays usable with demo data until
    // a GET /api/metrics route is added to app.py.
    const refreshMetrics = useCallback(async () => {
        try {
            const response = await fetch(`${API_BASE}/api/metrics`);
            if (!response.ok) throw new Error("Metrics service unavailable");
            const payload = await response.json();
            setAnalysis((current) => {
                const metrics = normalizeMetrics(payload, current.metrics);
                return {
                    ...current,
                    metrics,
                    trends: [...current.trends.slice(-5), buildTrendPoint(metrics)],
                    analytics: buildAnalytics(
                        payload,
                        current.analytics,
                        selectedFileName ?? undefined
                    ),
                };
            });
            setError(null);
        } catch {
            // Silently swallow — keeps demo data on dashboard
            setError(null);
        }
    }, [selectedFileName]);

    // Sends CSV to POST /predict, parses response, updates global state
    const analyzeFile = useCallback(async (file) => {
        const formData = new FormData();
        formData.append("file", file);
        setSelectedFileName(file.name);
        setLoading(true);
        setError(null);
        setSuccessMessage(null);

        try {
            const response = await fetch(`${API_BASE}/predict`, {
                method: "POST",
                body: formData,
            });
            if (!response.ok) {
                const errText = await response.text().catch(() => "");
                throw new Error(
                    `Prediction failed (HTTP ${response.status})${errText ? `: ${errText}` : ""}`
                );
            }

            const payload = await response.json();

            setAnalysis((current) => {
                const metrics = normalizeMetrics(payload.metrics ?? payload, current.metrics);
                const predictions = normalizePredictions(
                    payload.predictions,
                    current.predictions
                );
                return {
                    metrics,
                    predictions,
                    trends: [...current.trends.slice(-4), buildTrendPoint(metrics)],
                    analytics: buildAnalytics(
                        payload.analytics ?? payload,
                        current.analytics,
                        file.name
                    ),
                };
            });

            setSuccessMessage(`Processed ${file.name} successfully.`);
            return true;
        } catch (uploadError) {
            const message =
                uploadError instanceof Error
                    ? uploadError.message
                    : "Unable to reach the backend.";
            setError(message);
            return false;
        } finally {
            setLoading(false);
        }
    }, []);

    const value = useMemo(
        () => ({
            analysis,
            loading,
            error,
            successMessage,
            selectedFileName,
            analyzeFile,
            refreshMetrics,
            clearFeedback,
        }),
        [
            analysis,
            loading,
            error,
            successMessage,
            selectedFileName,
            analyzeFile,
            refreshMetrics,
            clearFeedback,
        ]
    );

    return _jsx(AnalysisContext.Provider, { value: value, children: children });
};

export const useAnalysis = () => {
    const context = useContext(AnalysisContext);
    if (!context)
        throw new Error("useAnalysis must be used within AnalysisProvider");
    return context;
};
