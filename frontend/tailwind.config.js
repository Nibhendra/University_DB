/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        campus: {
          900: "#071825",
          800: "#0b2233",
          700: "#13324a",
          500: "#1f5e8c",
          300: "#7ec8ff"
        },
        accent: {
          500: "#f4b740",
          600: "#e09b14"
        }
      },
      boxShadow: {
        glow: "0 0 0 1px rgba(126, 200, 255, 0.15), 0 20px 45px -20px rgba(8, 23, 35, 0.95)"
      }
    }
  },
  plugins: []
};
