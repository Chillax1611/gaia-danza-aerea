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
        gaia: {
          forest: "#4F6656", // Verde oscuro superior
          mint: "#73AFA3", // Verde claro/agua
          leaf: "#538666", // Verde medio
          sky: "#7BBFD8", // Azul claro cielo
          ocean: "#298DB5", // Azul medio vibrante
          deep: "#1A3E6C", // Azul oscuro profundo
        },
      },
    },
  },
  plugins: [],
};
export default config;
