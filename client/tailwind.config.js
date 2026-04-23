import defaultTheme from "tailwindcss/defaultTheme";
import tailwindcssAnimate from "tailwindcss-animate";
export default {
    darkMode: ["class"],
    content: ["./pages/**/*.{js,jsx}", "./components/**/*.{js,jsx}", "./app/**/*.{js,jsx}", "./src/**/*.{js,jsx}"],
    prefix: "",
    theme: {
        container: {
            center: true,
            padding: "1.25rem",
            screens: {
                "2xl": "1400px",
            },
        },
        extend: {
            colors: {
                border: "hsl(var(--border))",
                input: "hsl(var(--input))",
                ring: "hsl(var(--ring))",
                background: "hsl(var(--background))",
                foreground: "hsl(var(--foreground))",
                primary: {
                    DEFAULT: "hsl(var(--primary))",
                    foreground: "hsl(var(--primary-foreground))",
                },
                secondary: {
                    DEFAULT: "hsl(var(--secondary))",
                    foreground: "hsl(var(--secondary-foreground))",
                },
                destructive: {
                    DEFAULT: "hsl(var(--destructive))",
                    foreground: "hsl(var(--destructive-foreground))",
                },
                muted: {
                    DEFAULT: "hsl(var(--muted))",
                    foreground: "hsl(var(--muted-foreground))",
                },
                accent: {
                    DEFAULT: "hsl(var(--accent))",
                    foreground: "hsl(var(--accent-foreground))",
                },
                popover: {
                    DEFAULT: "hsl(var(--popover))",
                    foreground: "hsl(var(--popover-foreground))",
                },
                card: {
                    DEFAULT: "hsl(var(--card))",
                    foreground: "hsl(var(--card-foreground))",
                },
                brand: {
                    DEFAULT: "hsl(var(--brand))",
                    foreground: "hsl(var(--brand-foreground))",
                    secondary: "hsl(var(--brand-secondary))",
                },
                surface: {
                    DEFAULT: "hsl(var(--surface))",
                    strong: "hsl(var(--surface-strong))",
                    foreground: "hsl(var(--surface-foreground))",
                },
                positive: {
                    DEFAULT: "hsl(var(--positive))",
                    foreground: "hsl(var(--positive-foreground))",
                },
                negative: {
                    DEFAULT: "hsl(var(--negative))",
                    foreground: "hsl(var(--negative-foreground))",
                },
                warning: {
                    DEFAULT: "hsl(var(--warning))",
                    foreground: "hsl(var(--warning-foreground))",
                },
                sidebar: {
                    DEFAULT: "hsl(var(--sidebar-background))",
                    foreground: "hsl(var(--sidebar-foreground))",
                    primary: "hsl(var(--sidebar-primary))",
                    "primary-foreground": "hsl(var(--sidebar-primary-foreground))",
                    accent: "hsl(var(--sidebar-accent))",
                    "accent-foreground": "hsl(var(--sidebar-accent-foreground))",
                    border: "hsl(var(--sidebar-border))",
                    ring: "hsl(var(--sidebar-ring))",
                },
            },
            fontFamily: {
                sans: ["Inter", ...defaultTheme.fontFamily.sans],
            },
            borderRadius: {
                lg: "var(--radius)",
                md: "calc(var(--radius) - 2px)",
                sm: "calc(var(--radius) - 4px)",
            },
            boxShadow: {
                panel: "0 20px 60px -24px hsl(var(--shadow-panel) / 0.55)",
                glow: "0 0 0 1px hsl(var(--brand) / 0.25), 0 18px 54px -18px hsl(var(--brand) / 0.45)",
                lift: "0 22px 50px -28px hsl(var(--shadow-panel) / 0.7)",
            },
            backgroundImage: {
                "gradient-medical": "linear-gradient(135deg, hsl(var(--brand)), hsl(var(--brand-secondary)))",
                "gradient-panel": "linear-gradient(180deg, hsl(var(--surface) / 0.88), hsl(var(--surface-strong) / 0.92))",
                "gradient-hero": "radial-gradient(circle at top, hsl(var(--brand) / 0.3), transparent 42%), linear-gradient(135deg, hsl(var(--surface-strong)), hsl(var(--background)))",
            },
            keyframes: {
                "accordion-down": {
                    from: { height: "0" },
                    to: { height: "var(--radix-accordion-content-height)" },
                },
                "accordion-up": {
                    from: { height: "var(--radix-accordion-content-height)" },
                    to: { height: "0" },
                },
                "fade-in": {
                    "0%": { opacity: "0", transform: "translateY(12px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                "slide-up": {
                    "0%": { opacity: "0", transform: "translateY(24px)" },
                    "100%": { opacity: "1", transform: "translateY(0)" },
                },
                "pulse-soft": {
                    "0%, 100%": { transform: "scale(1)", opacity: "0.55" },
                    "50%": { transform: "scale(1.08)", opacity: "1" },
                },
                float: {
                    "0%, 100%": { transform: "translateY(0px)" },
                    "50%": { transform: "translateY(-8px)" },
                },
                shimmer: {
                    "0%": { backgroundPosition: "200% 0" },
                    "100%": { backgroundPosition: "-200% 0" },
                },
            },
            animation: {
                "accordion-down": "accordion-down 0.2s ease-out",
                "accordion-up": "accordion-up 0.2s ease-out",
                "fade-in": "fade-in 0.45s ease-out",
                "slide-up": "slide-up 0.6s cubic-bezier(0.16, 1, 0.3, 1)",
                "pulse-soft": "pulse-soft 3.2s ease-in-out infinite",
                float: "float 6s ease-in-out infinite",
                shimmer: "shimmer 2.2s linear infinite",
            },
        },
    },
    plugins: [tailwindcssAnimate],
};
