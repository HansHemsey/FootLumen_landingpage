import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pitch: {
          50: "#ecfdf4",
          100: "#d2f9e1",
          500: "#22c55e",
          700: "#15803d"
        },
        signal: {
          cyan: "#06b6d4",
          blue: "#2563eb",
          violet: "#7c3aed",
          amber: "#f59e0b"
        }
      },
      boxShadow: {
        glow: "0 18px 60px rgba(37, 99, 235, 0.16)",
        lift: "0 14px 34px rgba(15, 23, 42, 0.10)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
} satisfies Config;
