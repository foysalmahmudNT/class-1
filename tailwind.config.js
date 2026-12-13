/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        parchment: "#f7f3ea",
        parchmentDark: "#efe5d2",
        burgundy: "#7a1f2b",
        burgundyDark: "#5c151f",
        maroon: "#9b2c3c",
        gold: "#c9a227",
        goldLight: "#e8d6a5",
        cream: "#fbf7ee",
        ink: "#2d2420",
      },
      fontFamily: {
        bengaliSerif: ["'Noto Serif Bengali'", "serif"],
        bengaliSans: ["'Noto Sans Bengali'", "sans-serif"],
        hind: ["'Hind Siliguri'", "sans-serif"],
        display: ["'Great Vibes'", "cursive"],
      },
      animation: {
        "float": "float 6s ease-in-out infinite",
        "float-slow": "float 10s ease-in-out infinite",
        "pulse-slow": "pulse 5s ease-in-out infinite",
        "walk": "walk 1.2s ease-in-out infinite",
        "draw": "draw 2s ease-out forwards",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-16px)" },
        },
        walk: {
          "0%": { transform: "translateX(0) scaleX(1)" },
          "50%": { transform: "translateX(-4px) scaleX(1.02)" },
          "100%": { transform: "translateX(0) scaleX(1)" },
        },
        draw: {
          "0%": { strokeDasharray: "0, 1000", strokeDashoffset: "1000" },
          "100%": { strokeDasharray: "1000, 1000", strokeDashoffset: "0" },
        },
      },
    },
  },
  plugins: [],
}