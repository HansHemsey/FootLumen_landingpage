import type { Config } from "tailwindcss";

export default {
  content: ["./index.html", "./src/**/*.{ts,tsx}"],
  theme: {
    extend: {
      colors: {
        pitch: {
          50: "#ecfff6",
          100: "#d7f9e9",
          500: "#27C77A",
          700: "#168a53"
        },
        signal: {
          cyan: "#22C7E8",
          blue: "#123B73",
          violet: "#245b9e",
          amber: "#f59e0b"
        }
      },
      boxShadow: {
        glow: "0 18px 60px rgba(34, 199, 232, 0.18)",
        lift: "0 14px 34px rgba(15, 23, 42, 0.10)"
      },
      fontFamily: {
        sans: ["Inter", "ui-sans-serif", "system-ui", "sans-serif"]
      }
    }
  },
  plugins: []
} satisfies Config;
