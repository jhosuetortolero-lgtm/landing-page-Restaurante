/** @type {import('tailwindcss').Config} */
export default {
  content: ["./index.html", "./src/**/*.{js,jsx}"],
  theme: {
    extend: {
      colors: {
        abyss: "#090909",
        graphite: "#14110f",
        sand: "#f7f0e4",
        brass: "#d4a95d",
        wine: "#5d1d2a",
        ember: "#241b16",
      },
      fontFamily: {
        display: ['"Cormorant Garamond"', "serif"],
        sans: ['"Manrope"', "sans-serif"],
      },
      boxShadow: {
        glow: "0 0 40px rgba(212, 169, 93, 0.22)",
        panel: "0 18px 60px rgba(0, 0, 0, 0.35)",
      },
      backgroundImage: {
        "hero-radial":
          "radial-gradient(circle at top, rgba(212, 169, 93, 0.12), transparent 38%), radial-gradient(circle at 80% 20%, rgba(93, 29, 42, 0.18), transparent 24%), linear-gradient(180deg, #090909 0%, #0e0c0a 100%)",
      },
      animation: {
        float: "float 8s ease-in-out infinite",
        shimmer: "shimmer 2.8s linear infinite",
        tilt: "tilt 10s ease-in-out infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-12px)" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
        tilt: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
    },
  },
  plugins: [],
};
