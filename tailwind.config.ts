import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./src/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        primary: {
          DEFAULT: "#0B5C8E",
          foreground: "#FFFFFF",
        },
        secondary: {
          DEFAULT: "#1673A6",
          foreground: "#FFFFFF",
        },
        navy: {
          DEFAULT: "#0A1B2B",
          foreground: "#FFFFFF",
        },
        "background-gray": "#F4F8FB",
        "border-gray": "#E5EAF0",
      },
      fontFamily: {
        sans: ["var(--font-poppins)", "sans-serif"],
        inter: ["var(--font-inter)", "sans-serif"],
        amharic: ["var(--font-noto-sans-ethiopic)", "sans-serif"],
      },
      screens: {
        md: "768px",
      },
      backgroundImage: {
        "primary-gradient": "linear-gradient(135deg, #0B5C8E 0%, #1673A6 100%)",
        "auth-gradient":
          "linear-gradient(135deg, #0A1B2B 0%, #10273D 100%)",
      },
    },
  },
  plugins: [],
};

export default config;
