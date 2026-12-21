/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,ts,jsx,tsx}"],
  theme: {
    extend: {
      colors: {
        void: "#08090B",
        obsidian: "#111216",
        sandstone: "#C8A97E",
        gold: "#D4AF37",
        bronze: "#8C6239",
        desert: "#E0C9A6",
        olive: "#3B4236",
        slateBlue: "#5E7382"
      },
      fontFamily: {
        serif: ["'Cinzel'", "Georgia", "serif"],
        sans: ["'Inter'", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
};
