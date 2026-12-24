import type { Config } from "tailwindcss";

const withAlpha = (variable: string) => `rgb(var(${variable}) / <alpha-value>)`;

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        primary: withAlpha("--color-primary"),
        "on-primary": withAlpha("--color-on-primary"),
        "primary-hover": withAlpha("--color-primary-hover"),
        "primary-container": withAlpha("--color-primary-container"),
        "on-primary-container": withAlpha("--color-on-primary-container"),
        "forest-green": withAlpha("--color-forest-green"),
        "mint-soft": withAlpha("--color-mint-soft"),
        "gold-accent": withAlpha("--color-gold-accent"),
        "on-gold-accent": withAlpha("--color-on-gold-accent"),
        "gold-text": withAlpha("--color-gold-text"),
        "gold-soft": withAlpha("--color-gold-soft"),
        surface: withAlpha("--color-surface"),
        "surface-subtle": withAlpha("--color-surface-subtle"),
        "surface-container-low": withAlpha("--color-surface-container-low"),
        "surface-container": withAlpha("--color-surface-container"),
        "on-surface": withAlpha("--color-on-surface"),
        "on-surface-variant": withAlpha("--color-on-surface-variant"),
        outline: withAlpha("--color-outline"),
        "outline-variant": withAlpha("--color-outline-variant"),
        error: withAlpha("--color-error"),
        "on-error": withAlpha("--color-on-error"),
      },
      fontFamily: {
        display: ["var(--font-poppins)", "Poppins", "system-ui", "sans-serif"],
        headline: ["var(--font-poppins)", "Poppins", "system-ui", "sans-serif"],
        title: ["var(--font-poppins)", "Poppins", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
        label: ["var(--font-inter)", "Inter", "system-ui", "sans-serif"],
      },
      fontSize: {
        "display-lg": ["48px", { lineHeight: "58px", letterSpacing: "-0.5px", fontWeight: "700" }],
        "display-lg-mobile": ["32px", { lineHeight: "40px", letterSpacing: "-0.25px", fontWeight: "700" }],
        "headline-lg": ["36px", { lineHeight: "44px", letterSpacing: "-0.25px", fontWeight: "700" }],
        "headline-lg-mobile": ["28px", { lineHeight: "36px", letterSpacing: "0px", fontWeight: "700" }],
        "headline-md": ["28px", { lineHeight: "36px", letterSpacing: "0px", fontWeight: "600" }],
        "headline-sm": ["22px", { lineHeight: "30px", letterSpacing: "0px", fontWeight: "600" }],
        "title-lg": ["18px", { lineHeight: "26px", letterSpacing: "0px", fontWeight: "600" }],
        "title-md": ["16px", { lineHeight: "24px", letterSpacing: "0px", fontWeight: "600" }],
        "body-lg": ["16px", { lineHeight: "26px", letterSpacing: "0px", fontWeight: "400" }],
        "body-md": ["14px", { lineHeight: "22px", letterSpacing: "0px", fontWeight: "400" }],
        "label-lg": ["14px", { lineHeight: "20px", letterSpacing: "0.1px", fontWeight: "600" }],
        "label-md": ["12px", { lineHeight: "16px", letterSpacing: "0.2px", fontWeight: "500" }],
        "label-sm": ["12px", { lineHeight: "14px", letterSpacing: "0.3px", fontWeight: "500" }],
      },
      spacing: {
        "gutter-xs": "4px",
        "gutter-sm": "8px",
        "gutter-md": "16px",
        "gutter-lg": "24px",
        "gutter-xl": "32px",
        "section-sm": "48px",
        "section-lg": "72px",
        "page-margin": "32px",
      },
      maxWidth: {
        container: "1600px",
      },
      borderRadius: {
        sm: "6px",
        DEFAULT: "10px",
        md: "12px",
        lg: "16px",
        xl: "24px",
        full: "9999px",
      },
      transitionDuration: {
        "state-change": "150ms",
        "surface-enter": "250ms",
      },
      transitionTimingFunction: {
        "state-change": "ease-out",
        "surface-enter": "cubic-bezier(0.2, 0, 0, 1)",
      },
      boxShadow: {
        soft: "0 4px 20px -2px rgba(11, 93, 59, 0.08), 0 2px 6px -1px rgba(16, 30, 24, 0.04)",
        elevated: "0 12px 32px -8px rgba(11, 93, 59, 0.14), 0 4px 12px -4px rgba(16, 30, 24, 0.06)",
      },
      keyframes: {
        slideUpFade: {
          "0%": {
            opacity: "0",
            transform: "translateY(30px)",
          },
          "100%": {
            opacity: "1",
            transform: "translateY(0)",
          },
        },
      },
      animation: {
        slideUpFade: "slideUpFade 0.6s ease-out",
      },
    },
  },
  plugins: [],
};

export default config;
