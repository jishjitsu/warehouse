import type { Config } from "tailwindcss";

const config: Config = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "var(--background)",
        foreground: "var(--foreground)",
        primary: {
          red: '#DC2626', // For urgent/overdue items
          blue: '#0066FF', // Electric blue for normal operations
          yellow: '#FACC15', // For warnings/attention needed
        },
      },
    },
  },
  plugins: [],
};
export default config;
