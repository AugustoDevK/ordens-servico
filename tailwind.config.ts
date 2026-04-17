import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      fontFamily: {
        inter: ["var(--font-inter)", "ui-sans-serif", "system-ui"],
      },
      colors: {
        brand: {
          DEFAULT: "#3d1f0a",
          hover: "#5a2e10",
          light: "#f5ece6",
        },
      },
    },
  },
  plugins: [],
};

export default config;