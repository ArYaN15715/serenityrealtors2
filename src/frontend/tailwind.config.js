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
      padding: "1.25rem",
      screens: {
        "2xl": "1400px",
      },
    },
    extend: {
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
        // Serenity Realtors brand palette
        navy: {
          DEFAULT: "#0A1628",
          800: "#0D1E36",
          700: "#112444",
          600: "#162D56",
        },
        royal: "#1B3A6B",
        steel: "#2E6DB4",
        gold: {
          DEFAULT: "#C9A84C",
          light: "#e0c06a",
          pale: "#F5ECC8",
          muted: "rgba(201,168,76,0.15)",
        },
        serenity: {
          emerald: "#10B981",
          silver: "#B0BEC5",
          charcoal: "#2D3748",
          cream: "#F8F9FA",
          glass: "rgba(255,255,255,0.08)",
        },
        // Keep orange for legacy section compatibility during transition
        orange: {
          DEFAULT: "#FF5A2C",
          light: "#FF7A4C",
          pale: "#FFF0EB",
          tint: "#FFF7F4",
        },
      },
      fontFamily: {
        display: ["var(--font-display)", "sans-serif"],
        body: ["var(--font-body)", "sans-serif"],
        heading: ["Poppins", "sans-serif"],
        mono: ["var(--font-mono)", "monospace"],
      },
      borderRadius: {
        lg: "var(--radius)",
        md: "calc(var(--radius) - 2px)",
        sm: "calc(var(--radius) - 4px)",
        "2xl": "1rem",
        "3xl": "1.5rem",
        "4xl": "2rem",
      },
      boxShadow: {
        xs: "0 1px 2px 0 rgba(0,0,0,0.05)",
        // Legacy (kept for old sections)
        soft: "0 4px 12px 0 rgba(255, 90, 44, 0.08)",
        card: "0 2px 12px 0 rgba(10,22,40,0.10)",
        lift: "0 12px 32px 0 rgba(10,22,40,0.18)",
        hero: "0 16px 48px 0 rgba(10,22,40,0.35)",
        cta: "0 8px 24px 0 rgba(201,168,76,0.40)",
        subtle: "0 1px 4px 0 rgba(10,22,40,0.08)",
        // Serenity premium shadows
        "gold-glow": "0 0 24px rgba(201,168,76,0.35), 0 8px 32px rgba(10,22,40,0.25)",
        "gold-glow-sm": "0 0 12px rgba(201,168,76,0.25)",
        "glass": "0 8px 32px rgba(10,22,40,0.18), inset 0 1px 0 rgba(255,255,255,0.1)",
        "navy-deep": "0 20px 60px rgba(10,22,40,0.45)",
        "card-luxury": "0 4px 24px rgba(10,22,40,0.12), 0 1px 4px rgba(10,22,40,0.08)",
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
        "fade-in": {
          from: { opacity: "0", transform: "translateY(16px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "fade-up": {
          from: { opacity: "0", transform: "translateY(24px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        "slide-in": {
          from: { opacity: "0", transform: "translateX(-20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "slide-right": {
          from: { opacity: "0", transform: "translateX(20px)" },
          to: { opacity: "1", transform: "translateX(0)" },
        },
        "zoom-in": {
          from: { transform: "scale(0.94)", opacity: "0" },
          to: { transform: "scale(1)", opacity: "1" },
        },
        "hero-zoom": {
          from: { transform: "scale(1.0)" },
          to: { transform: "scale(1.08)" },
        },
        // Serenity float animation
        float: {
          "0%, 100%": { transform: "translateY(0px)" },
          "50%": { transform: "translateY(-8px)" },
        },
        // Gold shimmer
        shimmer: {
          "0%": { backgroundPosition: "-200% center" },
          "100%": { backgroundPosition: "200% center" },
        },
        // WhatsApp pulse ring
        "pulse-ring": {
          "0%": { transform: "scale(1)", opacity: "0.8" },
          "100%": { transform: "scale(1.6)", opacity: "0" },
        },
        // Gold pulse for CTAs
        "pulse-gold": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(201, 168, 76, 0.4)" },
          "50%": { boxShadow: "0 0 0 10px rgba(201, 168, 76, 0)" },
        },
        // Marquee
        marquee: {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
        // Scroll reveal
        "scroll-reveal": {
          from: { opacity: "0", transform: "translateY(32px)" },
          to: { opacity: "1", transform: "translateY(0)" },
        },
        // Legacy
        "pulse-orange": {
          "0%, 100%": { boxShadow: "0 0 0 0 rgba(255, 90, 44, 0.4)" },
          "50%": { boxShadow: "0 0 0 8px rgba(255, 90, 44, 0)" },
        },
        "scroll-x": {
          from: { transform: "translateX(0)" },
          to: { transform: "translateX(-50%)" },
        },
      },
      animation: {
        "accordion-down": "accordion-down 0.2s ease-out",
        "accordion-up": "accordion-up 0.2s ease-out",
        "fade-in": "fade-in 0.6s ease-out both",
        "fade-up": "fade-up 0.7s ease-out both",
        "slide-in": "slide-in 0.5s ease-out both",
        "slide-right": "slide-right 0.5s ease-out both",
        "zoom-in": "zoom-in 0.4s ease-out both",
        "hero-zoom": "hero-zoom 10s ease-in-out infinite alternate",
        float: "float 4s ease-in-out infinite",
        shimmer: "shimmer 2.5s linear infinite",
        "pulse-ring": "pulse-ring 1.5s ease-out infinite",
        "pulse-gold": "pulse-gold 2.5s ease-in-out infinite",
        marquee: "marquee 25s linear infinite",
        "scroll-reveal": "scroll-reveal 0.8s ease-out both",
        // Legacy
        "pulse-orange": "pulse-orange 2s ease-in-out infinite",
        "scroll-x": "scroll-x 20s linear infinite",
      },
      spacing: {
        "mobile-bar": "72px",
      },
      backdropBlur: {
        xs: "2px",
        glass: "12px",
        premium: "20px",
      },
    },
  },
  plugins: [typography, containerQueries, animate],
};
