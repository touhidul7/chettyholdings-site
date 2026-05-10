import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        /** Brand neutrals: anchored to accent #A7A9AC at 400; base #FFFFFF at 50 */
        neutral: {
          50: "#FFFFFF",
          100: "#F5F5F6",
          200: "#E8E9EA",
          300: "#D4D5D6",
          400: "#A7A9AC",
          500: "#949698",
          600: "#818385",
          700: "#6D6F72",
          800: "#515355",
          900: "#3A3C3E",
          950: "#2A2C2D",
        },
        brand: {
          base: "#FFFFFF",
          accent: "#A7A9AC",
          blue: "#00B7D9",
        },
      },
      fontFamily: {
        sans: ["var(--font-geist-sans)", "system-ui", "sans-serif"],
        mono: ["var(--font-geist-mono)", "ui-monospace", "monospace"],
      },
    },
  },
  plugins: [],
};

export default config;
