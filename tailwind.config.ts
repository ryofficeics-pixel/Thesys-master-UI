import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // ── Backgrounds ──────────────────────────────────────
        "bg-base":      "#0B0E11",
        "bg-panel":     "#12161C",
        "bg-panel-alt": "#161B22",
        // ── Borders ──────────────────────────────────────────
        "border-subtle": "#232830",
        // ── Text ─────────────────────────────────────────────
        "text-primary":   "#F5F6F7",
        "text-secondary": "#8B93A1",
        // ── Accents ──────────────────────────────────────────
        "accent-green":  "#1FCB6B",
        "accent-red":    "#F0465C",
        "accent-amber":  "#E8A33D",
        "accent-blue":   "#3B82F6",
        "accent-purple": "#7C6CF0",
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      fontSize: {
        "10": ["10px", { lineHeight: "14px" }],
        "11": ["11px", { lineHeight: "16px" }],
        "13": ["13px", { lineHeight: "20px" }],
      },
      borderColor: {
        DEFAULT: "#232830",
      },
    },
  },
  plugins: [],
};

export default config;
