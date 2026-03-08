/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        primary: { DEFAULT: "#C8860A", light: "#E4A825", dark: "#9A6407" },
        accent: { DEFAULT: "#F5C842", hover: "#E4B820" },
        bg: { DEFAULT: "#FAFAF7", secondary: "#F2EDE4" },
        card: { DEFAULT: "#FFFFFF", border: "#E8DFD0", hover: "#FFF8EE" },
        header: { DEFAULT: "#FFFFFF", border: "#E8DFD0" },
        nav: { DEFAULT: "#3D3325", hover: "#C8860A" },
        footer: {
          DEFAULT: "#1A1208",
          text: "#D4C4A8",
          muted: "#8C7B65",
          border: "#2E2010",
          link: "#E4A825",
        },
        heading: "#1A1208",
        body: "#3D3325",
        muted: "#8C7B65",
        input: {
          DEFAULT: "#FFFFFF",
          border: "#D4C4A8",
          focus: "#C8860A",
          text: "#1A1208",
        },
      },
      fontFamily: {
        sans: ["Inter", "Segoe UI", "sans-serif"],
        display: ["Playfair Display", "Georgia", "serif"],
      },
      borderRadius: {
        xl: "16px",
        "2xl": "24px",
      },
      boxShadow: {
        card: "0 2px 8px rgba(200,134,10,0.10)",
        "card-hover": "0 8px 24px rgba(200,134,10,0.18)",
      },
    },
  },
  plugins: [],
};
