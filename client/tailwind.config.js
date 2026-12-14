/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        sans: ["Plus Jakarta Sans", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      colors: {
        brand: {
          50: "#eaf6ee",
          100: "#cfead9",
          200: "#a9e3b8",
          300: "#72c57c",
          400: "#3fa866",
          500: "#26744e",
          600: "#20764d",
          700: "#115b37",
          800: "#0d4530",
          900: "#082f22",
          950: "#051d15",
        },
        ink: {
          50: "#f4f7f3",
          100: "#e7f0e7",
          200: "#dde8dd",
          300: "#b7c9b9",
          400: "#8ba28d",
          500: "#63766a",
          600: "#4c5f52",
          700: "#2c5d44",
          800: "#1f4a37",
          900: "#0c3a2b",
          950: "#082f22",
        },
        lime: {
          400: "#c4ee78",
          500: "#b8f46c",
          600: "#9bdb4d",
        },
      },
      boxShadow: {
        soft: "0 10px 40px -10px rgba(16, 19, 25, 0.15)",
        card: "0 4px 24px -4px rgba(16, 19, 25, 0.08)",
      },
      animation: {
        "fade-up": "fadeUp 0.6s ease-out forwards",
        float: "float 6s ease-in-out infinite",
      },
      keyframes: {
        fadeUp: {
          "0%": { opacity: 0, transform: "translateY(16px)" },
          "100%": { opacity: 1, transform: "translateY(0)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-12px)" },
        },
      },
    },
  },
  plugins: [],
};
