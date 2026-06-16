import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        limewash: "#F2ECE0",
        ink: "#14130F",
        iron: "#8A3A2C",
        sage: "#4F5B43",
        stone: "#C9BEAA",
      },
      fontFamily: {
        display: ["var(--font-instrument)", "ui-serif", "Georgia", "serif"],
        sans: ["var(--font-geist-sans)", "ui-sans-serif", "system-ui", "sans-serif"],
      },
      letterSpacing: {
        label: "0.08em",
        tightx: "-0.01em",
      },
    },
  },
  plugins: [],
};
export default config;
