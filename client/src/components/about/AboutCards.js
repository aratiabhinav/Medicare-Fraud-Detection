import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { Blocks, Database, FileSearch2 } from "lucide-react";
import SectionHeading from "@/components/common/SectionHeading";
const sections = [
    {
        icon: FileSearch2,
        title: "Abstract",
        body: "This system combines deep feature extraction, sequential modeling, and gradient boosting to detect potentially fraudulent Medicare claims while preserving human-readable monitoring outputs.",
    },
    {
        icon: Database,
        title: "Dataset",
        body: "It is designed for structured claim records, provider metadata, beneficiary context, utilization patterns, and engineered fraud indicators derived from CMS-style healthcare data.",
    },
    {
        icon: Blocks,
        title: "Architecture",
        body: "A CNN \u00B7 Transformer \u00B7 GNN \u00B7 XGBoost pipeline supports feature learning, contextual understanding, and final classification, with explainable scoring surfaced through the frontend dashboard.",
    },
];
const AboutCards = () => {
    return (_jsxs("section", { className: "container py-10 md:py-16", children: [_jsx(SectionHeading, { eyebrow: "Project details", title: "Why this system exists", description: "A modular, research-oriented frontend for presenting healthcare fraud insights with clarity and operational polish." }), _jsx("div", { className: "mt-8 grid gap-5 lg:grid-cols-3", children: sections.map(({ icon: Icon, title, body }, index) => (_jsxs("article", { className: "section-shell group min-h-[260px] p-6 transition-all duration-300 hover:-translate-y-1 hover:shadow-lift animate-fade-in", style: { animationDelay: `${index * 100}ms` }, children: [_jsx("div", { className: "flex h-12 w-12 items-center justify-center rounded-2xl border border-primary/30 bg-primary/10 text-primary transition-transform duration-300 group-hover:-translate-y-1", children: _jsx(Icon, { className: "h-5 w-5" }) }), _jsx("h3", { className: "mt-6 text-2xl font-bold", children: title }), _jsx("p", { className: "mt-4 text-sm leading-7 text-muted-foreground", children: body })] }, title))) })] }));
};
export default AboutCards;
