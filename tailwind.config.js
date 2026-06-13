/** @type {import('tailwindcss').Config} */
module.exports = {
  darkMode: "class",
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./sections/**/*.{js,ts,jsx,tsx,mdx}", // Add this if your About section is here
  ],
  theme: {
    extend: {
      colors: {
        "brand-sage": "#8A9A5B",
      },
    },
  },
  plugins: [],
}