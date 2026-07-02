/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        obsidian: {
          950: "#08090B",
          900: "#101114",
          850: "#15161A",
          800: "#1A1B20",
          700: "#232429",
          600: "#2E2F35",
        },
        copper: {
          200: "#F0DEC4",
          300: "#E4C49E",
          400: "#D6A876",
          500: "#C1885A",
          600: "#A66E45",
          700: "#835636",
        },
        ink: {
          100: "#F6F2EA",
          300: "#C9C4BA",
          500: "#8B8780",
          700: "#5C5954",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Fraunces", "ui-serif", "Georgia", "serif"],
      },
      borderRadius: {
        "3xl": "1.75rem",
        "4xl": "2.25rem",
      },
      boxShadow: {
        panel: "0 1px 0 0 rgba(255,255,255,0.03) inset, 0 30px 60px -30px rgba(0,0,0,0.6)",
        glow: "0 0 40px -8px rgba(198,141,92,0.35)",
      },
    },
  },
  plugins: [],
};
