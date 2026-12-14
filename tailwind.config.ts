import type { Config } from "tailwindcss";

// Palette et typographies de la direction artistique « Mission Control »
const config: Config = {
  content: ["./app/**/*.{ts,tsx}", "./components/**/*.{ts,tsx}", "./content/**/*.ts"],
  theme: {
    extend: {
      colors: {
        space: { DEFAULT: "#07080D", deep: "#05060A", panel: "#0D1018", line: "#1C2130" },
        ink: { DEFAULT: "#E6E8EE", dim: "#A3A9B8", faint: "#6B7283" },
        bang: { white: "#FFF8E7", gold: "#F5C26B", amber: "#E8A23A" },
        star: { light: "#6FB7FF", blue: "#3A7BD5" },
        nebula: { violet: "#8B5CF6", magenta: "#D946EF" },
        signal: "#22D3EE",
        up: "#34D399",
        down: "#F87171",
      },
      fontFamily: {
        display: ['"Space Grotesk Variable"', "system-ui", "sans-serif"],
        sans: ['"Inter Variable"', "system-ui", "sans-serif"],
        mono: ['"JetBrains Mono Variable"', "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};
export default config;
