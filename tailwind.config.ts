import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        // "navy" token re-skinned to P4 Studio ink/graphite (logo black)
        navy: {
          50: "#f5f6f7",
          100: "#e8eaec",
          200: "#d1d5d9",
          300: "#aab0b6",
          400: "#7c848c",
          500: "#565e66",
          600: "#3c434a",
          700: "#2c3238",
          800: "#1f2429",
          900: "#15191d",
          950: "#0d1013",
          DEFAULT: "#15191d",
        },
        // "gold" token re-skinned to P4 Studio steel/silver (logo grey)
        gold: {
          50: "#f4f6f7",
          100: "#e6eaed",
          200: "#ccd3d9",
          300: "#aab5be",
          400: "#8b97a1",
          500: "#6e7b86",
          600: "#5a656e",
          700: "#49525a",
          800: "#3d444b",
          900: "#343a40",
          DEFAULT: "#6e7b86",
        },
        charcoal: {
          DEFAULT: "#2a2d30",
          light: "#565b60",
        },
        cloud: {
          DEFAULT: "#f4f5f6",
          dark: "#e7e9ea",
        },
      },
      fontFamily: {
        heading: ["var(--font-montserrat)", "system-ui", "sans-serif"],
        body: ["var(--font-raleway)", "var(--font-inter)", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        eyebrow: "0.22em",
        menu: "0.14em",
      },
      maxWidth: {
        container: "1280px",
      },
      boxShadow: {
        soft: "0 2px 18px -8px rgba(15, 30, 46, 0.18)",
        card: "0 18px 50px -24px rgba(15, 30, 46, 0.35)",
        gold: "0 18px 40px -18px rgba(110, 123, 134, 0.5)",
        lift: "0 30px 60px -28px rgba(15, 30, 46, 0.45)",
      },
      transitionTimingFunction: {
        smooth: "cubic-bezier(0.22, 1, 0.36, 1)",
      },
      keyframes: {
        "fade-up": {
          "0%": { opacity: "0", transform: "translateY(14px)" },
          "100%": { opacity: "1", transform: "translateY(0)" },
        },
        "kenburns": {
          "0%": { transform: "scale(1)" },
          "100%": { transform: "scale(1.12)" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(0.95)", opacity: "0.7" },
          "70%": { transform: "scale(1.4)", opacity: "0" },
          "100%": { transform: "scale(1.4)", opacity: "0" },
        },
        marquee: {
          "0%": { transform: "translateX(0)" },
          "100%": { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "fade-up": "fade-up 0.7s cubic-bezier(0.22, 1, 0.36, 1) both",
        kenburns: "kenburns 16s ease-out both",
        "pulse-ring": "pulse-ring 2.4s cubic-bezier(0.4, 0, 0.6, 1) infinite",
        marquee: "marquee 32s linear infinite",
      },
    },
  },
  plugins: [],
};
export default config;
