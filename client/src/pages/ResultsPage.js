import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import AppShell from "@/components/layout/AppShell";
import MetricsSection from "@/components/dashboard/MetricsSection";
import PredictionTable from "@/components/results/PredictionTable";
import ResultsSummary from "@/components/results/ResultsSummary";
const ResultsPage = () => (_jsxs(AppShell, { children: [_jsx(ResultsSummary, {}), _jsx(MetricsSection, {}), _jsx(PredictionTable, {})] }));
export default ResultsPage;
