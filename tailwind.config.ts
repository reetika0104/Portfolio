import type { Config } from "tailwindcss";

const config: Config = {
  darkMode: "class",
  content: [
    "./app/**/*.{ts,tsx}",
    "./components/**/*.{ts,tsx}",
    "./sections/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // Brand palette
        lavender: {
          DEFAULT: "#8B7CF6",
          light: "#A78BFA",
          50: "#F3F1FE",
          100: "#E9E5FD",
          200: "#D4CBFB",
          300: "#B7A8F8",
          400: "#A78BFA",
          500: "#8B7CF6",
          600: "#7C5CE8",
          700: "#6941C6",
          800: "#5B36A3",
          900: "#4A2E82",
        },
        blush: {
          DEFAULT: "#F8D7E8",
          light: "#FCEAF3",
          dark: "#F3BFD8",
        },
        rose: {
          DEFAULT: "#E879A7",
          light: "#F0A0C1",
          dark: "#D95A8F",
        },
        ink: {
          50: "#F9FAFB",
          100: "#F3F4F6",
          200: "#E5E7EB",
          300: "#D1D5DB",
          400: "#9CA3AF",
          500: "#6B7280",
          600: "#4B5563",
          700: "#374151",
          800: "#1F2937",
          900: "#111827",
        },
        charcoal: {
          DEFAULT: "#1A1A22",
          light: "#26262F",
          lighter: "#2F2F3A",
          soft: "#3B3B45",
        },
        surface: {
          light: "#FAFAFC",
          gray: "#F5F5F7",
        },
      },
      fontFamily: {
        heading: ["var(--font-poppins)", "system-ui", "sans-serif"],
        body: ["var(--font-inter)", "system-ui", "sans-serif"],
      },
      borderRadius: {
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        soft: "0 4px 24px -8px rgba(139, 124, 246, 0.15)",
        "soft-lg": "0 12px 40px -12px rgba(139, 124, 246, 0.25)",
        glow: "0 0 32px -4px rgba(139, 124, 246, 0.45)",
        "glow-rose": "0 0 32px -4px rgba(232, 121, 167, 0.4)",
        card: "0 2px 16px -4px rgba(31, 41, 55, 0.08)",
      },
      backgroundImage: {
        "gradient-brand":
          "linear-gradient(135deg, #8B7CF6 0%, #A78BFA 50%, #E879A7 100%)",
        "gradient-soft":
          "linear-gradient(135deg, #F3F1FE 0%, #FCEAF3 100%)",
      },
      keyframes: {
        blob: {
          "0%, 100%": { transform: "translate(0, 0) scale(1)" },
          "33%": { transform: "translate(30px, -40px) scale(1.1)" },
          "66%": { transform: "translate(-20px, 20px) scale(0.95)" },
        },
        float: {
          "0%, 100%": { transform: "translateY(0)" },
          "50%": { transform: "translateY(-14px)" },
        },
        "gradient-shift": {
          "0%, 100%": { backgroundPosition: "0% 50%" },
          "50%": { backgroundPosition: "100% 50%" },
        },
        "fade-in": {
          from: { opacity: "0" },
          to: { opacity: "1" },
        },
      },
      animation: {
        blob: "blob 18s ease-in-out infinite",
        float: "float 6s ease-in-out infinite",
        "gradient-shift": "gradient-shift 8s ease infinite",
        "fade-in": "fade-in 0.6s ease forwards",
      },
    },
  },
  plugins: [],
};

export default config;
