import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Line, LineChart, CartesianGrid, XAxis, YAxis } from "recharts";
import { ChartContainer, ChartLegend, ChartLegendContent, ChartTooltip, ChartTooltipContent } from "@/components/ui/chart";
import { useAnalysis } from "@/context/AnalysisContext";
import SectionHeading from "@/components/common/SectionHeading";
const chartConfig = {
    accuracy: { label: "Accuracy", color: "hsl(var(--brand))" },
    f1: { label: "F1 Score", color: "hsl(var(--brand-secondary))" },
    auc: { label: "AUC", color: "hsl(var(--warning))" },
};
const PerformanceChart = () => {
    const { analysis } = useAnalysis();
    return (_jsx("section", { className: "container py-8", children: _jsxs("div", { className: "section-shell p-6 md:p-8", children: [_jsx(SectionHeading, { eyebrow: "Trend analytics", title: "Performance trajectory", description: "Recent training and inference checkpoints displayed across the core fraud-detection metrics." }), _jsx("div", { className: "mt-8 h-[320px] w-full", children: _jsx(ChartContainer, { config: chartConfig, className: "h-full w-full", children: _jsxs(LineChart, { data: analysis.trends, margin: { left: 8, right: 8, top: 16, bottom: 0 }, children: [_jsx(CartesianGrid, { vertical: false, stroke: "hsl(var(--border) / 0.45)" }), _jsx(XAxis, { dataKey: "time", tickLine: false, axisLine: false, tickMargin: 10 }), _jsx(YAxis, { tickLine: false, axisLine: false, tickMargin: 10, width: 38, domain: [80, 100] }), _jsx(ChartTooltip, { content: _jsx(ChartTooltipContent, { indicator: "line" }) }), _jsx(ChartLegend, { content: _jsx(ChartLegendContent, {}) }), _jsx(Line, { type: "monotone", dataKey: "accuracy", stroke: "var(--color-accuracy)", strokeWidth: 3, dot: false }), _jsx(Line, { type: "monotone", dataKey: "f1", stroke: "var(--color-f1)", strokeWidth: 3, dot: false }), _jsx(Line, { type: "monotone", dataKey: "auc", stroke: "var(--color-auc)", strokeWidth: 3, dot: false })] }) }) })] }) }));
};
export default PerformanceChart;
