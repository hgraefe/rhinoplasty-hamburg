import type { Config } from "tailwindcss";

export default {
  content: [
    "./pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./components/**/*.{js,ts,jsx,tsx,mdx}",
    "./app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        "primary": "#040827",
        "light": "#F2F0EF",
      },
      gridTemplateColumns: {
        "xl": "repeat(12, 82px)",
      }
    },
  },
  plugins: [],
} satisfies Config;
