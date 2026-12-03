/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./themes/musab-kutim/layouts/**/*.html",
    "./layouts/**/*.html",
    "./content/**/*.md"
  ],
  theme: {
    extend: {
      colors: {
        sand: { 100: "#EFECE3", 200: "#D6C8B5" },
        terracotta: { 500: "#AE8466" },
        umber: { 700: "#75553C" },
        olive: { 600: "#666E52" }
      },
      fontFamily: {
        sans: ['"Plus Jakarta Sans"', "ui-sans-serif", "system-ui", "sans-serif"],
        serif: ["Amiri", "Georgia", "serif"]
      }
    }
  },
  plugins: []
};
