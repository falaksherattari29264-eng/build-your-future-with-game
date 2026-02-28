import typography from "@tailwindcss/typography";
import containerQueries from "@tailwindcss/container-queries";
import animate from "tailwindcss-animate";

/** @type {import('tailwindcss').Config} */
export default {
  darkMode: ["class"],
  content: ["index.html", "src/**/*.{js,ts,jsx,tsx,html,css}"],
  theme: {
    container: {
      center: true,
      padding: "2rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
      fontFamily: {
        display: ['"Bricolage Grotesque"', "Outfit", "sans-serif"],
        sans: ["Outfit", '"Mona Sans"', "sans-serif"],
        mono: ['"JetBrains Mono"', "monospace"],
      },
      colors: {
        border: "oklch(var(--border))",
        input: "oklch(var(--input))",
        ring: "oklch(var(--ring) / <alpha-value>)",
        background: "oklch(var(--background))",
        foreground: "oklch(var(--foreground))",
        primary: {
          DEFAULT: "oklch(var(--primary) / <alpha-value>)",
          foreground: "oklch(var(--primary-foreground))",
        },
        secondary: {
          DEFAULT: "oklch(var(--secondary) / <alpha-value>)",
          foreground: "oklch(var(--secondary-foreground))",
        },
        destructive: {
          DEFAULT: "oklch(var(--destructive) / <alpha-value>)",
          foreground: "oklch(var(--destructive-foreground))",
        },
        muted: {
          DEFAULT: "oklch(var(--muted) / <alpha-value>)",
          foreground: "oklch(var(--muted-foreground) / <alpha-value>)",
        },
        accent: {
          DEFAULT: "oklch(var(--accent) / <alpha-value>)",
          foreground: "oklch(var(--accent-foreground))",
        },
        popover: {
          DEFAULT: "oklch(var(--popover))",
          foreground: "oklch(var(--popover-foreground))",
        },
        card: {
          DEFAULT: "oklch(var(--card))",
          foreground: "oklch(var(--card-foreground))",
        },
        chart: {
          1: "oklch(var(--chart-1))",
          2: "oklch(var(--chart-2))",
          3: "oklch(var(--chart-3))",
          4: "oklch(var(--chart-4))",
          5: "oklch(var(--chart-5))",
        },
        sidebar: {
          DEFAULT: "oklch(var(--sidebar))",
          foreground: "oklch(var(--sidebar-foreground))",
          primary: "oklch(var(--sidebar-primary))",
          "primary-foreground": "oklch(var(--sidebar-primary-foreground))",
          accent: "oklch(var(--sidebar-accent))",
          "accent-foreground": "oklch(var(--sidebar-accent-foreground))",
          border: "oklch(var(--sidebar-border))",
          ring: "oklch(var(--sidebar-ring))",
        },
        // Gaming palette extensions
        gaming: {
          orange: "oklch(0.72 0.18 50)",
          "orange-dim": "oklch(0.55 0.15 50)",
          red: "oklch(0.58 0.22 22)",
          "red-dim": "oklch(0.45 0.18 22)",
          dark: "oklch(0.10 0.005 260)",
          "dark-2": "oklch(0.13 0.008 260)",
          "dark-3": "oklch(0.16 0.010 260)",
          "dark-4": "oklch(0.20 0.012 260)",
          amber: "oklch(0.78 0.16 60)",
          green: "oklch(0.62 0.18 150)",
          blue: "oklch(0.62 0.22 280)",
          purple: "oklch(0.58 0.22 300)",
        },
        whatsapp: "oklch(0.62 0.18 150)",
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        "4xl": "2rem",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0,0,0,0.3)",
        "glow-orange":
          "0 0 12px oklch(0.72 0.18 50 / 0.4), 0 0 24px oklch(0.72 0.18 50 / 0.2)",
        "glow-red":
          "0 0 12px oklch(0.58 0.22 22 / 0.4), 0 0 24px oklch(0.58 0.22 22 / 0.2)",
        "glow-green":
          "0 0 12px oklch(0.62 0.18 150 / 0.4), 0 0 24px oklch(0.62 0.18 150 / 0.2)",
        "card-dark": "0 4px 24px rgba(0,0,0,0.5), 0 1px 4px rgba(0,0,0,0.3)",
      },
      keyframes: {
        "accordion-down": {
          from: { height: "0" },
          to: { height: "var(--radix-accordion-content-height)" },
        },
        "accordion-up": {
          from: { height: "var(--radix-accordion-content-height)" },
          to: { height: "0" },
        },
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "0.8" },
          "100%": { transform: "scale(1.8)", opacity: "0" },
        },
        "neon-pulse": {
          "0%, 100%": {
            textShadow:
              "0 0 10px oklch(0.72 0.18 50 / 0.8), 0 0 20px oklch(0.72 0.18 50 / 0.5)",
          },
          "50%": {
            textShadow: "0 0 5px oklch(0.72 0.18 50 / 0.4)",
          },
        },
        "slide-up": {
          from: { opacity: "0", transform: "translateY(20px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "whatsapp-bounce": {
          "0%, 100%": { transform: "scale(1)" },
          "50%": { transform: "scale(1.1)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "pulse-ring": "pulse-ring 2s ease-out infinite",
        "neon-pulse": "neon-pulse 3s ease-in-out infinite",
        "slide-up": "slide-up 0.6s ease-out forwards",
        "whatsapp-bounce": "whatsapp-bounce 2s ease-in-out infinite",
      },
    },
  },
  plugins: [typography, containerQueries, animate],
};
