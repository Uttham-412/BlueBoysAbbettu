import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  darkMode: "class",
  theme: {
    extend: {
      colors: {
        background: {
          DEFAULT: "#030408",
          surface: "#080D18",
          elevated: "#0E1526",
          hover: "#141F36",
        },
        brand: {
          navy: "#0A0F1D",
          deep: "#1E3A8A",
          primary: "#1D4ED8",
          blue: "#2563EB",
          royal: "#3B82F6",
        },
        accent: {
          gold: "#F59E0B",
          goldDark: "#D97706",
        },
        content: {
          primary: "#F8FAFC",
          secondary: "#94A3B8",
          muted: "#64748B",
          dim: "#475569",
        },
        border: {
          subtle: "rgba(255, 255, 255, 0.08)",
          medium: "rgba(255, 255, 255, 0.15)",
          blue: "rgba(37, 99, 235, 0.3)",
        },
      },
      fontFamily: {
        sans: ["var(--font-sans)", "system-ui", "-apple-system", "sans-serif"],
        display: ["var(--font-display)", "var(--font-sans)", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      letterSpacing: {
        cinematic: "0.25em",
        tightest: "-0.04em",
      },
      boxShadow: {
        "glow-royal": "0 0 40px -5px rgba(37, 99, 235, 0.4)",
        "glow-gold": "0 0 30px -5px rgba(245, 158, 11, 0.3)",
      },
      backgroundImage: {
        "radial-storm":
          "radial-gradient(circle at 50% 40%, rgba(37, 99, 235, 0.3) 0%, rgba(10, 15, 29, 0.8) 50%, rgba(3, 4, 8, 1) 100%)",
      },
      borderRadius: {
        "restrained-sm": "4px",
        "restrained-md": "8px",
        "restrained-lg": "12px",
      },
    },
  },
  plugins: [],
};

export default config;
