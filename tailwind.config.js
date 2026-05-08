/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],

  theme: {
    extend: {
      colors: {
        natural: {
          bg: "#f5f5f0",
          primary: "#5a5a40",
          accent: "#d4a373",
          border: "#e5e5d1",
          text: "#2d2d2a",
        },
      },
    },
  },

  plugins: [],
}