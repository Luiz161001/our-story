/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        bg: "rgb(var(--bg) / <alpha-value>)",
        surface: "rgb(var(--surface) / <alpha-value>)",
        border: "rgb(var(--border) / <alpha-value>)",
        fg: "rgb(var(--fg) / <alpha-value>)",
        muted: "rgb(var(--muted-fg) / <alpha-value>)",

        brown: "rgb(var(--brown) / <alpha-value>)",
        vanilla: "rgb(var(--vanilla) / <alpha-value>)",
        burgundy: "rgb(var(--burgundy) / <alpha-value>)",
        blush: "rgb(var(--blush) / <alpha-value>)",
        sage: "rgb(var(--sage) / <alpha-value>)",
      },
      boxShadow: {
        soft: "var(--shadow-soft)",
      },
      borderRadius: {
        xl2: "var(--radius-lg)",
      },
      maxWidth: {
        content: "1040px",
      },
    },
  },
  plugins: [],
};
