import { jsx as _jsx } from "react/jsx-runtime";
import AppShell from "@/components/layout/AppShell";
import AboutCards from "@/components/about/AboutCards";
const AboutPage = () => (_jsx(AppShell, { children: _jsx(AboutCards, {}) }));
export default AboutPage;
