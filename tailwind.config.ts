import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./app/**/*.{js,ts,jsx,tsx,mdx}",     // App Router
    "./components/**/*.{js,ts,jsx,tsx}", // Kalau pakai folder components
    "./pages/**/*.{js,ts,jsx,tsx}"       // Optional jika masih ada pages
  ],
  theme: {
    extend: {},
  },
  plugins: [],
};

export default config;