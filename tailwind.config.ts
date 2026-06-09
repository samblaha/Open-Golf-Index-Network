import type { Config } from "tailwindcss";

const config: Config = {
  content: ["./app/**/*.{js,ts,jsx,tsx,mdx}", "./components/**/*.{js,ts,jsx,tsx,mdx}", "./lib/**/*.{js,ts,jsx,tsx,mdx}"],
  theme: {
    extend: {
      colors: {
        fairway: "#0f5132",
        mint: "#d7f5e8",
        sand: "#f6efd8",
      },
    },
  },
  plugins: [],
};

export default config;
