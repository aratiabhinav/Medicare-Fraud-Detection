import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { useMemo, useRef, useState } from "react";
import { AlertCircle, CheckCircle2, Download, FileUp, LoaderCircle, UploadCloud } from "lucide-react";
import { Button } from "@/components/ui/button";
import { Alert, AlertDescription, AlertTitle } from "@/components/ui/alert";
import SectionHeading from "@/components/common/SectionHeading";
import { Table, TableBody, TableCell, TableHead, TableHeader, TableRow } from "@/components/ui/table";
import { useAnalysis } from "@/context/AnalysisContext";
import { sampleDatasetCsv, sampleDatasetHeaders, sampleDatasetRows } from "@/data/sampleDataset";
const UploadDropzone = () => {
    const inputRef = useRef(null);
    const [dragActive, setDragActive] = useState(false);
    const [file, setFile] = useState(null);
    const { analyzeFile, loading, error, successMessage, clearFeedback } = useAnalysis();
    const sampleDatasetUrl = useMemo(() => URL.createObjectURL(new Blob([sampleDatasetCsv], { type: "text/csv;charset=utf-8;" })), []);
    const handleDragState = (event, active) => {
        event.preventDefault();
        event.stopPropagation();
        setDragActive(active);
    };
    const handleFile = (nextFile) => {
        clearFeedback();
        setFile(nextFile);
    };
    const onSubmit = async () => {
        if (!file)
            return;
        await analyzeFile(file);
    };
    return (_jsxs("section", { className: "container py-10 md:py-16", children: [_jsxs("div", { className: "grid gap-6 lg:grid-cols-[1.1fr_0.9fr]", children: [_jsxs("div", { className: "section-shell p-6 md:p-8", children: [_jsx(SectionHeading, { eyebrow: "Dataset upload", title: "Drop claims data for instant fraud scoring", description: "Upload CSV claim batches through a touch-friendly drag-and-drop interface. Your existing backend endpoint remains the processing engine." }), _jsxs("div", { onDragEnter: (event) => handleDragState(event, true), onDragOver: (event) => handleDragState(event, true), onDragLeave: (event) => handleDragState(event, false), onDrop: (event) => {
                                    handleDragState(event, false);
                                    const droppedFile = event.dataTransfer.files?.[0] ?? null;
                                    handleFile(droppedFile);
                                }, className: `mt-8 rounded-[1.5rem] border border-dashed p-8 text-center transition-all duration-300 ${dragActive ? "border-primary bg-primary/10 shadow-glow" : "border-border bg-surface/50"}`, children: [_jsx("div", { className: "mx-auto flex h-16 w-16 items-center justify-center rounded-3xl border border-primary/25 bg-primary/10 text-primary", children: loading ? _jsx(LoaderCircle, { className: "h-8 w-8 animate-spin" }) : _jsx(UploadCloud, { className: "h-8 w-8" }) }), _jsxs("div", { className: "mt-6 space-y-2", children: [_jsx("h3", { className: "text-2xl font-bold", children: loading ? "Processing dataset" : "Drag & drop your CSV file" }), _jsx("p", { className: "mx-auto max-w-md text-sm leading-6 text-muted-foreground", children: "Validate new provider claims, transaction histories, or engineered feature batches in one step." })] }), _jsx("input", { ref: inputRef, type: "file", accept: ".csv", className: "hidden", onChange: (event) => handleFile(event.target.files?.[0] ?? null) }), _jsxs("div", { className: "mt-8 flex flex-col items-center justify-center gap-3 sm:flex-row", children: [_jsxs(Button, { variant: "hero", size: "lg", onClick: () => inputRef.current?.click(), children: [_jsx(FileUp, { className: "h-4 w-4" }), "Select file"] }), _jsx(Button, { variant: "glow", size: "lg", disabled: !file || loading, onClick: onSubmit, children: loading ? "Analyzing…" : "Upload & analyze" })] }), _jsx("p", { className: "mt-5 text-sm text-muted-foreground", children: file ? `Selected: ${file.name}` : "Accepted format: CSV claim data exports" }), loading ? (_jsxs("div", { className: "mt-8 space-y-3", children: [_jsx("div", { className: "shimmer-bar h-3 w-full" }), _jsx("div", { className: "shimmer-bar h-3 w-4/5" }), _jsx("div", { className: "shimmer-bar h-3 w-3/5" })] })) : null] }), _jsxs("div", { className: "mt-6 space-y-3", children: [successMessage ? (_jsxs(Alert, { className: "border-positive/35 bg-positive/10 text-foreground [&>svg]:text-positive", children: [_jsx(CheckCircle2, { className: "h-4 w-4" }), _jsx(AlertTitle, { children: "Upload complete" }), _jsx(AlertDescription, { children: successMessage })] })) : null, error ? (_jsxs(Alert, { variant: "destructive", className: "border-destructive/40 bg-destructive/10 text-foreground [&>svg]:text-destructive", children: [_jsx(AlertCircle, { className: "h-4 w-4" }), _jsx(AlertTitle, { children: "Backend connection issue" }), _jsx(AlertDescription, { children: error })] })) : null] })] }), _jsxs("div", { className: "section-shell p-6 md:p-8", children: [_jsx("p", { className: "text-sm font-semibold uppercase tracking-[0.14em] text-primary", children: "Workflow" }), _jsx("div", { className: "mt-6 space-y-5", children: [
                                    ["1", "Upload dataset", "Drop new Medicare claim exports or provider summaries."],
                                    ["2", "Run scoring", "The backend generates prediction scores and aggregate metrics."],
                                    ["3", "Inspect results", "Review fraud signals, confidence, and monitoring context."],
                                ].map(([step, title, description]) => (_jsxs("div", { className: "flex gap-4 rounded-3xl border border-border/60 bg-surface/40 p-4", children: [_jsx("div", { className: "flex h-11 w-11 shrink-0 items-center justify-center rounded-2xl bg-primary/12 font-bold text-primary", children: step }), _jsxs("div", { children: [_jsx("p", { className: "font-semibold text-foreground", children: title }), _jsx("p", { className: "mt-1 text-sm leading-6 text-muted-foreground", children: description })] })] }, step))) })] })] }), _jsxs("div", { className: "section-shell mt-6 p-6 md:p-8", children: [_jsx(SectionHeading, { eyebrow: "Sample dataset", title: "Reference the expected claim file pattern", description: "Use this example structure before uploading your own CSV. The preview mirrors the expected column order and formatting.", action: _jsx(Button, { asChild: true, variant: "glow", size: "lg", children: _jsxs("a", { href: sampleDatasetUrl, download: "medicare_sample_dataset.csv", children: [_jsx(Download, { className: "h-4 w-4" }), "Download sample CSV"] }) }) }), _jsx("div", { className: "mt-6 overflow-hidden rounded-[1.25rem] border border-border/70 bg-surface/35", children: _jsxs(Table, { children: [_jsx(TableHeader, { children: _jsx(TableRow, { className: "border-border/70 bg-surface/70 hover:bg-surface/70", children: sampleDatasetHeaders.map((header) => (_jsx(TableHead, { className: "whitespace-nowrap font-semibold text-foreground", children: header }, header))) }) }), _jsx(TableBody, { children: sampleDatasetRows.map((row) => (_jsx(TableRow, { className: "bg-surface/10 hover:bg-surface/30", children: row.map((value, index) => (_jsx(TableCell, { className: "whitespace-nowrap text-sm text-muted-foreground", children: value }, `${row[0]}-${sampleDatasetHeaders[index]}`))) }, row[0]))) })] }) })] })] }));
};
export default UploadDropzone;
