import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      colors: {
        accent: {
          DEFAULT: "#2DD4BF",
          dark: "#0D9488",
          light: "#5EEAD4",
        },
        surface: {
          DEFAULT: "#0A0A0A",
          1: "#111111",
          2: "#1A1A1A",
          3: "#222222",
        },
        muted: "#6B7280",
      },
      animation: {
        "fade-in": "fadeIn 0.8s ease forwards",
        shimmer: "shimmer 2.5s infinite",
      },
      keyframes: {
        fadeIn: {
          "0%": { opacity: "0", transform: "translateY(20px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      screens: {
        xs: "390px",
      },
    },
  },
  plugins: [],
};
export default config;
