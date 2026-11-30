/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        display: ['"Michroma"', "sans-serif"],
        sans: ['"Poppins"', "sans-serif"],
      },
      colors: {
        canvas: "#09090B",
        surface: {
          DEFAULT: "#111113",
          hover: "#18181B",
          subtle: "#1C1C20",
        },
        line: {
          DEFAULT: "#27272A",
          strong: "#3F3F46",
        },
        ink: {
          DEFAULT: "#F4F4F5",
          muted: "#A1A1AA",
          subtle: "#8A8A93",
        },
        accent: {
          DEFAULT: "#60A5FA",
          hover: "#93C5FD",
          ring: "#3B82F6",
          soft: "rgba(59, 130, 246, 0.1)",
        },
        status: {
          DEFAULT: "#34D399",
        },
      },
    },
  },
  plugins: [],
}