import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        bg: {
          primary: "#080B0F",
          secondary: "#0D1117",
          surface: "#111820",
        },
        accent: {
          teal: "#00C2A8",
          "teal-dim": "rgba(0, 194, 168, 0.08)",
        },
        text: {
          primary: "#F0F4F8",
          secondary: "#8B9AB0",
          dim: "#4A5568",
        },
        border: "#1C2A3A",
        squad: {
          blue: "#2563EB",
          green: "#16A34A",
          amber: "#D97706",
          red: "#DC2626",
          purple: "#7B2FBE",
        },
      },
      fontFamily: {
        display: ["var(--font-bebas-neue)", "sans-serif"],
        body: ["var(--font-dm-sans)", "sans-serif"],
        mono: ["var(--font-dm-mono)", "monospace"],
      },
      letterSpacing: {
        display: "0.05em",
      },
    },
  },
  plugins: [],
};
export default config;
