import type { Config } from "tailwindcss";

/**
 * Design tokens.
 *
 * Palette was extracted directly from the supplied logo files (the brand
 * teal is sampled, not guessed — see README "Design system" section) and
 * extended into a small, deliberate 6-colour system: one brand teal, two
 * dark "ink" surfaces, one warm gold accent (the lamp/magic motif), and two
 * neutrals. Two accents in tension (cool teal + warm gold) rather than a
 * single arbitrary bright colour on near-black is a deliberate choice — see
 * the design notes in README.md.
 */
const config: Config = {
  darkMode: "class",
  content: [
    "./src/app/**/*.{ts,tsx}",
    "./src/components/**/*.{ts,tsx}",
  ],
  theme: {
    container: {
      center: true,
      padding: {
        DEFAULT: "1.25rem",
        sm: "2rem",
        lg: "3rem",
        xl: "4rem",
      },
    },
    extend: {
      colors: {
        teal: {
          DEFAULT: "#40C4DD",
          50: "#EAFBFF",
          100: "#CFF4FB",
          200: "#9FE8F5",
          300: "#6FDAEC",
          400: "#40C4DD",
          500: "#2AA9C2",
          600: "#1E8AA0",
          700: "#186C7D",
          800: "#124F5C",
          900: "#0B3138",
        },
        ink: {
          DEFAULT: "#0A1E22",
          soft: "#123138",
          deep: "#071619",
          line: "rgba(255,255,255,0.10)",
        },
        gold: {
          DEFAULT: "#E0A855",
          soft: "#F1CE97",
          deep: "#B87F2E",
        },
        paper: {
          DEFAULT: "#F6F9F9",
          raised: "#FFFFFF",
        },
        slate: {
          DEFAULT: "#4B6167",
          heading: "#0B2024",
        },
      },
      fontFamily: {
        display: ["var(--font-unbounded)", "system-ui", "sans-serif"],
        sans: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      backgroundImage: {
        "grid-glow":
          "radial-gradient(ellipse 80% 60% at 70% 15%, rgba(64,196,221,0.16) 0%, transparent 60%)",
        "ink-radial":
          "radial-gradient(ellipse 85% 65% at 72% 18%, rgba(64,196,221,0.16) 0%, rgba(64,196,221,0.05) 45%, transparent 72%), linear-gradient(180deg, #FFFFFF 0%, #F6F9F9 100%)",
      },
      boxShadow: {
        card: "0 1px 2px rgba(11,32,36,0.04), 0 12px 32px rgba(11,32,36,0.08)",
        "card-hover": "0 2px 4px rgba(11,32,36,0.06), 0 24px 48px rgba(11,32,36,0.14)",
        glow: "0 0 60px rgba(64,196,221,0.35)",
      },
      borderRadius: {
        xl2: "1.25rem",
        xl3: "1.75rem",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(24px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        float: {
          "0%,100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-10px)" },
        },
        "pulse-glow": {
          "0%,100%": { opacity: "0.5" },
          "50%": { opacity: "1" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.16,1,0.3,1) forwards",
        float: "float 6s ease-in-out infinite",
        "pulse-glow": "pulse-glow 3s ease-in-out infinite",
        marquee: "marquee 32s linear infinite",
        "marquee-fast": "marquee 22s linear infinite",
        "marquee-slow": "marquee 36s linear infinite",
      },
      transitionTimingFunction: {
        "out-expo": "cubic-bezier(0.16, 1, 0.3, 1)",
      },
    },
  },
  plugins: [],
};

export default config;
