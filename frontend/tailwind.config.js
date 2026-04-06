/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}", // scan all React/TSX files
  ],
  theme: {
    extend: {
      colors: {
        "krishi-green": {
          50: "#f0fdf4",
          100: "#dcfce7",
          200: "#bbf7d0",
          300: "#86efac",
          400: "#4ade80",
          500: "#22c55e",
          600: "#16a34a",
          700: "#15803d",
          800: "#166534",
          900: "#14532d",
          950: "#052e16",
        },
        "soil-brown": {
          50: "#faf5f0",
          100: "#f5e9d7",
          200: "#e9d0b0",
          300: "#ddb37f",
          400: "#d29857",
          500: "#c67d3b",
          600: "#b86530",
          700: "#964e29",
          800: "#7c4026",
          900: "#673623",
          950: "#381a12",
        },
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"],
        display: ["Poppins", "ui-sans-serif", "system-ui", "sans-serif"], // headings
      },
      animation: {
        "bounce-slow": "bounce 3s infinite",
      },
    },
  },
  plugins: [],
};
