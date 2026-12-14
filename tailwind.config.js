/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#C8302A", deep: "#8E1F1D" },
        paper: "#F6EEE6",
        sand: "#EBDDCF",
        ink: "#1A0F0F",
        mist: "#E9E7E4",
      },
      fontFamily: { sans: ["var(--font-manrope)", "system-ui", "sans-serif"] },
    },
  },
  plugins: [],
};
