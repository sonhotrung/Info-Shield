import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          bg: "#FAFAFA",
          surface: "#FFF0F3",
          navy: "#1E293B",
          primary: "#E11D48",
          teal: "#E11D48",
          danger: "#E11D48",
          accent: "#E11D48",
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
