import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { cn } from "@/lib/utils";
const SectionHeading = ({ eyebrow, title, description, action, className }) => {
    return (_jsxs("div", { className: cn("flex flex-col gap-4 md:flex-row md:items-end md:justify-between", className), children: [_jsxs("div", { className: "space-y-2", children: [eyebrow ? _jsx("p", { className: "text-sm font-semibold uppercase tracking-[0.14em] text-primary", children: eyebrow }) : null, _jsxs("div", { className: "space-y-2", children: [_jsx("h2", { className: "text-2xl font-bold tracking-tight md:text-3xl", children: title }), description ? _jsx("p", { className: "max-w-2xl text-sm leading-6 text-muted-foreground md:text-base", children: description }) : null] })] }), action] }));
};
export default SectionHeading;
