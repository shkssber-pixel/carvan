import type { Config } from "tailwindcss";

/**
 * Design System — منصة الكرافانات
 * كل قيمة هنا مشتقة مباشرة من وثيقة "Product Design" المعتمدة.
 * لا تُضاف ألوان/خطوط جديدة هنا دون تحديث الوثيقة أولًا.
 */
const config: Config = {
  darkMode: "class",
  content: ["./src/app/**/*.{ts,tsx}", "./src/components/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        // الهوية الأساسية
        "horizon-ink": "#14181C",
        "dune-sand": "#EFE8DA",
        "steel-aluminum": "#A9A9A2",
        "qatari-gold": {
          DEFAULT: "#B8863B",
          light: "#D1A968",
          dark: "#8F6A2C",
        },
        "desert-night": "#2B3A4A",

        // ألوان الحالة الدلالية
        success: "#3F7A5E",
        warning: "#C99A3B",
        error: "#B3453D",
        info: "#3E5C74",
        disabled: {
          bg: "#D8D3C6",
          text: "#9B9B93",
        },
      },
      fontFamily: {
        // العناوين الكبيرة
        display: ["var(--font-display)", "sans-serif"],
        "display-ar": ["var(--font-display-ar)", "sans-serif"],
        // النصوص الأساسية
        body: ["var(--font-body)", "sans-serif"],
        "body-ar": ["var(--font-body-ar)", "sans-serif"],
        // الأرقام والمواصفات والأسعار فقط
        mono: ["var(--font-mono)", "monospace"],
      },
      fontSize: {
        // Type Scale — نسبة 1.25 (Major Third)
        xs: ["0.75rem", { lineHeight: "1.5" }], // 12px
        sm: ["0.875rem", { lineHeight: "1.5" }], // 14px
        base: ["1rem", { lineHeight: "1.6" }], // 16px
        lg: ["1.25rem", { lineHeight: "1.5" }], // 20px
        xl: ["1.5625rem", { lineHeight: "1.4" }], // ~25px
        "2xl": ["1.953rem", { lineHeight: "1.3" }], // ~31px
        "3xl": ["2.441rem", { lineHeight: "1.2" }], // ~39px
        "4xl": ["3.052rem", { lineHeight: "1.1" }], // ~49px
        "5xl": ["3.815rem", { lineHeight: "1.05" }], // ~61px
      },
      spacing: {
        // Spacing Scale — وحدة أساس 4px
        18: "4.5rem",
        22: "5.5rem",
      },
      borderRadius: {
        sm: "4px",
        md: "8px",
        lg: "16px",
      },
      boxShadow: {
        sm: "0 1px 2px 0 rgb(20 24 28 / 0.06)",
        md: "0 4px 12px 0 rgb(20 24 28 / 0.08)",
        lg: "0 12px 32px 0 rgb(20 24 28 / 0.12)",
      },
      screens: {
        // Breakpoints معتمدة من وثيقة التصميم
        sm: "480px",
        md: "768px", // Tablet
        lg: "1024px", // Desktop
        xl: "1440px", // Large Desktop
      },
      maxWidth: {
        container: "1440px",
      },
      transitionDuration: {
        150: "150ms",
        200: "200ms",
        250: "250ms",
        300: "300ms",
        400: "400ms",
      },
      keyframes: {
        "horizon-draw": {
          "0%": { transform: "scaleX(0)" },
          "100%": { transform: "scaleX(1)" },
        },
        "fade-slide-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "toast-in": {
          "0%": { opacity: "0", transform: "translateY(-8px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        pulse: {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.5" },
        },
      },
      animation: {
        "horizon-draw": "horizon-draw 1000ms ease-out forwards",
        "fade-slide-up": "fade-slide-up 400ms ease-out forwards",
        "toast-in": "toast-in 250ms ease-out forwards",
        "skeleton-pulse": "pulse 1.8s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};

export default config;
