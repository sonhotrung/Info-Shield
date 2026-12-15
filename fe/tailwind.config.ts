import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#FFFCF8",
          navy: "#201B1D",
          primary: "#C5102D",
          strong: "#A30C25",
          blush: "#F9D2E0",
          rose: "#FFF0F4",
          line: "#E3D7D8",
          muted: "#645A5E",
          danger: "#B91C2C",
          accent: "#F59E0B",
        },
      },
      fontFamily: {
        sans: ["var(--font-be-vietnam)", "system-ui", "sans-serif"],
      },
    },
  },
  plugins: [],
};

export default config;
