import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./components/**/*.{ts,tsx}",
    "./app/**/*.{ts,tsx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ["var(--font-inter)", "Inter", "Barlow", "sans-serif"],
        heading: [
          "var(--font-space-grotesk)",
          "Space Grotesk",
          "Poppins",
          "Barlow",
          "sans-serif",
        ],
      },
      colors: {
        primary: "#003087",
        "primary-medium": "#004BB5",
        "primary-soft": "#E8EEFB",
        secondary: "#004BB5",
        accent: "#00C8FF",
        muted: "#5A6070",
        border: "#DADEE7",
        surface: "#FFFFFF",
        "surface-alt": "#F4F6FA",
        foreground: "#141D2E",
        "primary-deep": "#0E2758",
        "hero-end": "#0066CC",
      },
      borderRadius: {
        xl: "14px",
        lg: "14px",
        md: "12px",
        sm: "10px",
      },
      boxShadow: {
        brand: "0 10px 30px rgba(14, 39, 88, 0.08)",
        "brand-lg": "0 20px 50px rgba(14, 39, 88, 0.12)",
      },
    },
  },
  plugins: [],
};

export default config;