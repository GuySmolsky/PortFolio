/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#030014",
        card: "rgba(255, 255, 255, 0.03)",
        border: "rgba(255, 255, 255, 0.08)",
        primary: {
          DEFAULT: "#6366f1", // electric indigo
          glow: "rgba(99, 102, 241, 0.15)",
        },
        secondary: {
          DEFAULT: "#06b6d4", // cyan
          glow: "rgba(6, 182, 212, 0.15)",
        },
        accent: {
          DEFAULT: "#10b981", // emerald
          glow: "rgba(16, 185, 129, 0.15)",
        }
      },
      fontFamily: {
        sans: ["Inter", "sans-serif"],
        display: ["Outfit", "sans-serif"],
        mono: ["JetBrains Mono", "Fira Code", "monospace"],
      },
      animation: {
        'pulse-slow': 'pulse 4s cubic-bezier(0.4, 0, 0.6, 1) infinite',
      }
    },
  },
  plugins: [],
}
