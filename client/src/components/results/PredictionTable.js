import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import SectionHeading from "@/components/common/SectionHeading";
import { useAnalysis } from "@/context/AnalysisContext";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
const PredictionTable = () => {
    const { analysis } = useAnalysis();
    return (_jsx("section", { className: "container pb-16", children: _jsxs("div", { className: "section-shell overflow-hidden p-6 md:p-8", children: [_jsx(SectionHeading, { eyebrow: "Predictions", title: "Scored provider claims", description: "Rows are color-coded for rapid triage across fraud and non-fraud outcomes." }), _jsx("div", { className: "mt-8 overflow-hidden rounded-[1.5rem] border border-border/70 bg-surface/35", children: _jsxs(Table, { children: [_jsx(TableHeader, { children: _jsxs(TableRow, { className: "border-border/70 bg-surface/70 hover:bg-surface/70", children: [_jsx(TableHead, { children: "Claim ID" }), _jsx(TableHead, { children: "Provider" }), _jsx(TableHead, { children: "Type" }), _jsx(TableHead, { children: "Region" }), _jsx(TableHead, { children: "Score" }), _jsx(TableHead, { children: "Status" })] }) }), _jsx(TableBody, { children: analysis.predictions.map((row) => {
                                    const fraud = row.label === "Fraud";
                                    return (_jsxs(TableRow, { className: fraud ? "bg-negative/8 hover:bg-negative/12" : "bg-positive/8 hover:bg-positive/12", children: [_jsx(TableCell, { className: "font-semibold", children: row.id }), _jsx(TableCell, { children: row.provider }), _jsx(TableCell, { children: row.claimType }), _jsx(TableCell, { children: row.region }), _jsxs(TableCell, { children: [Math.round(row.score * 100), "%"] }), _jsx(TableCell, { children: _jsx("span", { className: `status-pill ${fraud ? "border-negative/35 bg-negative/10 text-negative" : "border-positive/35 bg-positive/10 text-positive"}`, children: row.label }) })] }, row.id));
                                }) })] }) })] }) }));
};
export default PredictionTable;
