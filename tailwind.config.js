/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/app/**/*.{js,jsx}",
    "./src/components/**/*.{js,jsx}",
    "./src/lib/**/*.{js,jsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Warm Vermont / river / coffee palette.
        cream: "#FAF5EC", // page background
        sand: "#F0E7D6", // subtle surfaces / cards
        pine: "#2E4636", // primary deep barn-green
        moss: "#5B7355", // secondary green
        river: "#6E8CA0", // Ottauquechee slate-blue
        lantern: "#E0A458", // amber accent / CTA
        clay: "#B5613B", // terracotta accent
        ink: "#2A2622", // body text
      },
      fontFamily: {
        // Wired to the next/font CSS variables set in layout.js.
        display: ["var(--font-fraunces)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        soft: "0 8px 30px -12px rgba(42, 38, 34, 0.18)",
        card: "0 12px 40px -18px rgba(42, 38, 34, 0.25)",
      },
      maxWidth: {
        content: "72rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
      },
    },
  },
  plugins: [],
};
