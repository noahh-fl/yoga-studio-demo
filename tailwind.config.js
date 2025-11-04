/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        navy: "#0E2A47",
        sea: "#2EB8B8",
        sand: "#F3EDE6",
      },
      borderRadius: { xl2: "1.25rem" },
      boxShadow: { soft: "0 6px 24px rgba(0,0,0,0.08)" },
    },
  },
  plugins: [],
};

