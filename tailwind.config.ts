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
        bg: "#2a2a28",
        "bg-card": "#313130",
        "bg-card2": "#363635",
        "bg-blue": "#2d3a50",
        cream: "#e8d9ca",
        orange: "#f4711e",
        "orange-dark": "#c25510",
      },
      fontFamily: {
        grotesk: ["Space Grotesk", "sans-serif"],
        mono: ["Roboto Mono", "monospace"],
      },
      fontSize: {
        "hero": "clamp(42px, 5vw, 72px)",
        "display": "clamp(60px, 8vw, 120px)",
        "footer-big": "clamp(36px, 7vw, 100px)",
      },
    },
  },
  plugins: [],
};

export default config;
