import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { DatabaseZap, RefreshCw, ScanSearch, ShieldEllipsis } from "lucide-react";
import { useAnalysis } from "@/context/AnalysisContext";
import SectionHeading from "@/components/common/SectionHeading";
const AnalyticsSection = () => {
    const { analysis, selectedFileName } = useAnalysis();
    const cards = [
        { icon: ShieldEllipsis, label: "Status", value: analysis.analytics.modelStatus },
        { icon: DatabaseZap, label: "Dataset", value: selectedFileName ?? analysis.analytics.dataset },
        { icon: RefreshCw, label: "Training", value: analysis.analytics.trainingWindow },
        { icon: ScanSearch, label: "Last refresh", value: analysis.analytics.lastTrained },
    ];
    return (_jsxs("section", { className: "container space-y-6 py-8 pb-16", children: [_jsx(SectionHeading, { eyebrow: "Operations", title: "Analytics context", description: "Operational details that help analysts understand dataset freshness, model cadence, and monitoring readiness." }), _jsx("div", { className: "grid gap-5 md:grid-cols-2 xl:grid-cols-4", children: cards.map(({ icon: Icon, label, value }, index) => (_jsxs("div", { className: "section-shell flex min-h-[168px] flex-col justify-between p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift animate-fade-in", style: { animationDelay: `${index * 120}ms` }, children: [_jsx("div", { className: "flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 text-primary", children: _jsx(Icon, { className: "h-5 w-5" }) }), _jsxs("div", { className: "space-y-2", children: [_jsx("p", { className: "text-sm text-muted-foreground", children: label }), _jsx("p", { className: "text-lg font-semibold leading-7", children: value })] })] }, label))) })] }));
};
export default AnalyticsSection;
