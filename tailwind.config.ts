import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      screens: {
        xs: "475px",
      },
      colors: {
        // Cobalt blue: brand base. 600 is the text/button shade (5.9:1 on white).
        primary: {
          DEFAULT: "#1D5BD8",
          50: "#EEF4FF",
          100: "#DCE7FE",
          200: "#BBD0FD",
          300: "#8DB0FA",
          400: "#5A88F2",
          500: "#3570E6",
          600: "#1D5BD8",
          700: "#1847AD",
          800: "#173C8A",
          900: "#14306B",
        },
        // Teal: supporting hue, used in the page backdrop and the "solution" marker.
        teal: {
          DEFAULT: "#0E9F9A",
          50: "#EAFBF9",
          400: "#2DC4BD",
          500: "#0E9F9A",
        },
        // Amber: the single accent. Logo mark and "expert" level only.
        accent: "#F29A1F",
        ink: "#0B1B33",
        muted: "#4B5A73",
        faint: "#5F6C85",
        line: "#D9E2F0",
        mist: "#EEF3FA",
        canvas: "#F3F6FB",
        surface: "#F8FAFD",
        border: "#D9E2F0",
      },
      fontFamily: {
        sans: [
          "Inter",
          "SF Pro Display",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "Helvetica Neue",
          "Arial",
          "sans-serif",
        ],
      },
      fontSize: {
        "display-xl": [
          "clamp(2.8rem, 6vw, 5.5rem)",
          { lineHeight: "1.05", letterSpacing: "-0.04em", fontWeight: "700" },
        ],
        "display-lg": [
          "clamp(2.2rem, 5vw, 4rem)",
          { lineHeight: "1.08", letterSpacing: "-0.03em", fontWeight: "700" },
        ],
        "display-md": [
          "clamp(1.75rem, 4vw, 3rem)",
          { lineHeight: "1.1", letterSpacing: "-0.02em", fontWeight: "600" },
        ],
        "display-sm": [
          "clamp(1.5rem, 3vw, 2.25rem)",
          { lineHeight: "1.15", letterSpacing: "-0.02em", fontWeight: "600" },
        ],
      },
      spacing: {
        "18": "4.5rem",
        "22": "5.5rem",
        "30": "7.5rem",
        "34": "8.5rem",
      },
      animation: {
        float: "float 6s ease-in-out infinite",
        "float-slow": "float 8s ease-in-out infinite",
        "pulse-soft": "pulse-soft 4s ease-in-out infinite",
        shimmer: "shimmer 2s linear infinite",
      },
      keyframes: {
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-20px)" },
        },
        "pulse-soft": {
          "0%, 100%": { opacity: "1" },
          "50%": { opacity: "0.7" },
        },
        shimmer: {
          "0%": { backgroundPosition: "-200% 0" },
          "100%": { backgroundPosition: "200% 0" },
        },
      },
      backdropBlur: {
        xs: "2px",
      },
    },
  },
  plugins: [],
};

export default config;
