import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { ActivitySquare, BarChart4, ShieldCheck } from "lucide-react";
import { useAnalysis } from "@/context/AnalysisContext";
import SectionHeading from "@/components/common/SectionHeading";
const metricMeta = [
    { key: "accuracy", label: "Accuracy", icon: ShieldCheck, accent: "text-primary", note: "Balanced model correctness across current batches." },
    { key: "f1", label: "F1 Score", icon: ActivitySquare, accent: "text-brand-secondary", note: "Precision and recall harmonized for fraud detection." },
    { key: "auc", label: "AUC", icon: BarChart4, accent: "text-warning", note: "Ranking strength between fraud and non-fraud cases." },
];
const MetricsSection = () => {
    const { analysis } = useAnalysis();
    return (_jsxs("section", { className: "container space-y-6 py-8", children: [_jsx(SectionHeading, { eyebrow: "Model metrics", title: "Performance overview", description: "Key indicators for the current Medicare fraud classifier, surfaced in a compact executive view." }), _jsx("div", { className: "grid gap-5 md:grid-cols-3", children: metricMeta.map(({ key, label, icon: Icon, accent, note }, index) => (_jsxs("article", { className: "section-shell group relative overflow-hidden p-6 transition-transform duration-300 hover:-translate-y-1 animate-fade-in", style: { animationDelay: `${index * 120}ms` }, children: [_jsx("div", { className: "absolute inset-x-0 top-0 h-1 bg-gradient-medical opacity-90" }), _jsxs("div", { className: "flex items-center justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "text-sm text-muted-foreground", children: label }), _jsxs("p", { className: "metric-value mt-3", children: [analysis.metrics[key], "%"] })] }), _jsx("div", { className: "rounded-2xl border border-border/70 bg-accent/60 p-3 transition-transform duration-300 group-hover:-translate-y-1", children: _jsx(Icon, { className: `h-5 w-5 ${accent}` }) })] }), _jsx("p", { className: "mt-5 text-sm leading-6 text-muted-foreground", children: note })] }, key))) })] }));
};
export default MetricsSection;
