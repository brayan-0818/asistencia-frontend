/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        areandina: {
          light: "#a8e6cf",
          DEFAULT: "#00a86b",
          dark: "#007a4b",
        },
      },
    },
  },
  plugins: [],
}
