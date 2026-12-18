/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        brand: { DEFAULT: "#E76425", deep: "#E76425" },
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
