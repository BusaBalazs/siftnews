/** @type {import('tailwindcss').Config} */
export default {
  darkMode: "class",
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      fontFamily: {
        // Newsreader - headlines and featured stories
        display: ["'Newsreader'", "Georgia", "serif"],
        // Inter - navigation, body copy, labels, wordmark
        body: ["'Inter'", "sans-serif"],
        mono: ["'Inter'", "sans-serif"],
        grotesk: ["'Inter'", "sans-serif"],
      },
      // Palette (see src/index.css): primary #E52E72, secondary #12141D, neutral #F6F7FA
      colors: {
        accent: "var(--accent)",
      },
    },
  },
  plugins: [],
};