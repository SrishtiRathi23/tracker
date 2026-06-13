import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        quest: {
          sky: "#DFF5FF",
          skyDeep: "#2F9DEA",
          mint: "#9DE8D8",
          teal: "#10BDB4",
          navy: "#061840",
          muted: "#5D6D8F",
          card: "rgba(255,255,255,0.86)",
          stroke: "#CFEFFA",
          green: "#45BD55",
          orange: "#FF9F1C",
          coral: "#FF6B57",
          yellow: "#FFC83D"
        }
      },
      boxShadow: {
        soft: "0 20px 60px rgba(47, 157, 234, 0.12)",
        card: "0 18px 36px rgba(6, 24, 64, 0.08)"
      },
      borderRadius: {
        "4xl": "2rem"
      },
      backgroundImage: {
        "hero-sky":
          "radial-gradient(circle at top left, rgba(255,255,255,0.9), transparent 35%), radial-gradient(circle at top right, rgba(255,255,255,0.45), transparent 25%), linear-gradient(180deg, #c7ebff 0%, #dff5ff 42%, #f7fcff 100%)"
      }
    }
  },
  plugins: []
};

export default config;
