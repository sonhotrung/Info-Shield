import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#F8FAFC",
          navy: "#0F172A",
          primary: "#2563EB",
          teal: "#0D9488",
          danger: "#DC2626",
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
