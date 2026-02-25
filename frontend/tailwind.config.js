/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          yellow: {
            DEFAULT: "#F4C400",
            hover: "#D9AD00",
            soft: "#FFF4BF",
          },
          blue: {
            DEFAULT: "#2E4FA2",
            hover: "#243E82",
          },
        },
      },
    },
  },
  plugins: [],
};