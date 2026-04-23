import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { BadgeAlert, CircleCheckBig } from "lucide-react";
import { useAnalysis } from "@/context/AnalysisContext";
import SectionHeading from "@/components/common/SectionHeading";
import { Card, CardContent, CardHeader, CardTitle } from "@/components/ui/card";
const ResultsSummary = () => {
    const { analysis } = useAnalysis();
    const flagged = analysis.predictions.filter((item) => item.label === "Fraud").length;
    const cleared = analysis.predictions.length - flagged;
    return (_jsxs("section", { className: "container py-10", children: [_jsx(SectionHeading, { eyebrow: "Prediction review", title: "Latest inference summary", description: "Fast overview of suspicious cases and lower-risk claims from the most recent evaluation batch." }), _jsxs("div", { className: "mt-6 grid gap-5 md:grid-cols-2", children: [_jsxs(Card, { className: "section-shell border-negative/25 bg-negative/10 shadow-none", children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center gap-3 text-xl", children: [_jsx(BadgeAlert, { className: "h-5 w-5 text-negative" }), "Fraud alerts"] }) }), _jsxs(CardContent, { children: [_jsx("p", { className: "metric-value text-negative", children: flagged }), _jsx("p", { className: "mt-3 text-sm leading-6 text-muted-foreground", children: "Claims with elevated anomaly likelihood requiring analyst attention." })] })] }), _jsxs(Card, { className: "section-shell border-positive/25 bg-positive/10 shadow-none", children: [_jsx(CardHeader, { children: _jsxs(CardTitle, { className: "flex items-center gap-3 text-xl", children: [_jsx(CircleCheckBig, { className: "h-5 w-5 text-positive" }), "Non-fraud cases"] }) }), _jsxs(CardContent, { children: [_jsx("p", { className: "metric-value text-positive", children: cleared }), _jsx("p", { className: "mt-3 text-sm leading-6 text-muted-foreground", children: "Claims currently scored as low-risk by the model pipeline." })] })] })] })] }));
};
export default ResultsSummary;
