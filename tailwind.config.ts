import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./lib/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        ink: "#102A43",
        navy: "#0B3D91",
        navyDeep: "#072B67",
        teal: "#0E9F6E",
        mist: "#F8FAFC",
        line: "#E4EAF2",
      },
      boxShadow: {
        soft: "0 16px 45px rgba(15, 43, 75, 0.08)",
        card: "0 8px 28px rgba(15, 43, 75, 0.07)",
      },
      borderRadius: {
        "4xl": "2rem",
      },
    },
  },
  plugins: [],
};

export default config;
