import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        ink: "#000000",
        "ink-soft": "#595A59",
        paper: "#FEFFFE",
        accent: "#6184D8",
        "accent-light": "#A8BEF0",
        navy: "#172554",
        panel: "#F6F8FC",
      },
      fontFamily: {
        sans: ["var(--font-work-sans)", "system-ui", "sans-serif"],
        display: ["var(--font-spinnaker)", "system-ui", "sans-serif"],
        sub: ["var(--font-kanit)", "system-ui", "sans-serif"],
      },
      fontSize: {
        hero: ["clamp(2.25rem, 4.3vw, 3.85rem)", { lineHeight: "1.12", letterSpacing: "-0.025em" }],
      },
      boxShadow: {
        float: "0 14px 30px -12px rgba(0, 0, 0, 0.25)",
      },
    },
  },
  plugins: [],
};

export default config;
