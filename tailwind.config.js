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
        // Warm Vermont / woodcut folk-art palette (crunchy, cabin, antique).
        cream: "#F6EEDD", // aged-paper background
        sand: "#ECE0C8", // subtle surfaces
        pine: "#2C4031", // primary deep barn-green
        moss: "#5B7355", // secondary green
        sage: "#8A9A78", // soft folk green
        river: "#6E8CA0", // Ottauquechee slate-blue
        lantern: "#E0A458", // amber accent / CTA
        ochre: "#C98A2B", // mustard / printed gold
        clay: "#B5613B", // terracotta accent
        rust: "#A8432B", // folk brick-red
        bark: "#5A4632", // warm wood brown
        ink: "#2A2420", // text
      },
      fontFamily: {
        // Wired to the next/font CSS variables set in layout.js.
        display: ["var(--font-fraunces)", "ui-serif", "Georgia", "serif"],
        hand: ["var(--font-caveat)", "ui-serif", "cursive"], // hand-lettered accents
        sans: ["var(--font-inter)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      borderRadius: {
        xl: "1rem",
        "2xl": "1.25rem",
        "3xl": "1.75rem",
      },
      boxShadow: {
        // Flatter, "printed on paper" shadows — less floaty/corporate.
        soft: "0 2px 0 0 rgba(42, 36, 32, 0.12)",
        card: "0 6px 0 -2px rgba(44, 64, 49, 0.16)",
        frame: "0 0 0 1px rgba(90,70,50,0.25), 0 10px 24px -18px rgba(42,36,32,0.5)",
      },
      maxWidth: {
        content: "72rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(12px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        sway: {
          "0%, 100%": { transform: "rotate(-3deg)" },
          "50%": { transform: "rotate(3deg)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.6s ease-out both",
        sway: "sway 6s ease-in-out infinite",
      },
    },
  },
  plugins: [],
};
