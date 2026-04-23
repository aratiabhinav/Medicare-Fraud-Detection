import { jsx as _jsx, jsxs as _jsxs } from "react/jsx-runtime";
import { NavLink } from "react-router-dom";
import { Activity, Upload, BarChart3, Info, ShieldCheck, LogIn } from "lucide-react";
import { cn } from "@/lib/utils";
const navItems = [
    { to: "/", label: "Home", icon: Activity },
    { to: "/upload", label: "Upload", icon: Upload },
    { to: "/results", label: "Results", icon: BarChart3 },
    { to: "/about", label: "About", icon: Info },
    { to: "/login", label: "Login", icon: LogIn },
];
const AppShell = ({ children }) => {
    return (_jsxs("div", { className: "relative min-h-screen overflow-hidden", children: [_jsx("div", { className: "pointer-events-none absolute inset-x-0 top-0 h-[32rem] hero-beam blur-3xl" }), _jsx("div", { className: "medical-grid absolute inset-0 opacity-30" }), _jsx("header", { className: "sticky top-0 z-40 border-b border-border/60 bg-background/75 backdrop-blur-2xl", children: _jsxs("div", { className: "container flex min-h-20 items-center justify-between gap-4", children: [_jsxs(NavLink, { to: "/", className: "group flex items-center gap-3", children: [_jsx("div", { className: "flex h-11 w-11 items-center justify-center rounded-2xl border border-primary/25 bg-primary/10 shadow-glow transition-transform duration-300 group-hover:-translate-y-0.5", children: _jsx(ShieldCheck, { className: "h-5 w-5 text-primary" }) }), _jsxs("div", { children: [_jsx("p", { className: "text-sm font-semibold uppercase tracking-[0.18em] text-primary", children: "Medicare" }), _jsx("p", { className: "text-sm text-muted-foreground", children: "Fraud Detection System" })] })] }), _jsx("nav", { className: "flex items-center gap-2 overflow-x-auto rounded-full border border-border/70 bg-surface/60 p-1.5 shadow-panel", children: navItems.map(({ to, label, icon: Icon }) => (_jsxs(NavLink, { to: to, end: to === "/", className: ({ isActive }) => cn("flex min-w-fit items-center gap-2 rounded-full px-4 py-2 text-sm font-medium text-muted-foreground transition-all duration-300 hover:text-foreground", isActive && "bg-primary text-primary-foreground shadow-glow"), children: [_jsx(Icon, { className: "h-4 w-4" }), _jsx("span", { children: label })] }, to))) })] }) }), _jsx("main", { className: "relative z-10", children: children }), _jsx("footer", { className: "relative z-10 border-t border-border/60 bg-surface/70 backdrop-blur-xl", children: _jsxs("div", { className: "container flex flex-col gap-3 py-8 text-sm text-muted-foreground md:flex-row md:items-center md:justify-between", children: [_jsxs("div", { children: [_jsx("p", { className: "font-semibold text-foreground", children: "Medicare Fraud Detection System" }), _jsx("p", { children: "CNN \u00B7 Transformer \u00B7 GNN \u00B7 XGBoost monitoring workspace for healthcare claims integrity." })] }), _jsx("p", { children: "Built for secure anomaly screening, explainable prediction review, and operational analytics." })] }) })] }));
};
export default AppShell;
