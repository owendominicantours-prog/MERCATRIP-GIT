/** @type {import('tailwindcss').Config} */
module.exports = {
  content: ["./app/**/*.{js,ts,tsx}", "./components/**/*.{js,ts,tsx}"],
  theme: {
    extend: {
      colors: {
        brand: {
          DEFAULT: "#003d52",
          light: "#087987",
          soft: "#43cdd2"
        },
        accent: "#f4a51c"
      },
      boxShadow: {
        card: "0 20px 45px rgba(0, 61, 82, 0.16)",
        glass: "0 15px 35px rgba(255, 255, 255, 0.3)"
      },
      fontFamily: {
        slate: ["Slate", "Inter", "sans-serif"],
        "dm-sans": ["'DM Sans'", "Inter", "sans-serif"]
      }
    }
  },
  plugins: []
};
