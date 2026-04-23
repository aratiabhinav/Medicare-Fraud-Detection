import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useEffect } from "react";
import AppShell from "@/components/layout/AppShell";
import HeroSection from "@/components/dashboard/HeroSection";
import MetricsSection from "@/components/dashboard/MetricsSection";
import PerformanceChart from "@/components/dashboard/PerformanceChart";
import AnalyticsSection from "@/components/dashboard/AnalyticsSection";
import { useAnalysis } from "@/context/AnalysisContext";
const Index = () => {
    const { refreshMetrics } = useAnalysis();
    useEffect(() => {
        refreshMetrics();
    }, [refreshMetrics]);
    return (_jsxs(AppShell, { children: [_jsx(HeroSection, {}), _jsx(MetricsSection, {}), _jsx(PerformanceChart, {}), _jsx(AnalyticsSection, {})] }));
};
export default Index;
