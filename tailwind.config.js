/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        surface: "#FDF8F5",
        "surface-dim": "#E8DED8",
        "surface-container-lowest": "#FFFFFF",
        "surface-container-low": "#F7EFEB",
        "surface-container": "#F1E7E1",
        "surface-container-high": "#EBDFD8",
        "surface-container-highest": "#E5D7CF",
        "on-surface": "#1F1A17",
        "on-surface-variant": "#4F453F",
        outline: "#81756E",
        "outline-variant": "#D4C3B9",
        primary: "#6D4A8A",
        "on-primary": "#FFFFFF",
        "primary-container": "#EADDFF",
        "on-primary-container": "#21005D",
        secondary: "#625B71",
        "on-secondary": "#FFFFFF",
        "secondary-container": "#E8DEF8",
        "on-secondary-container": "#1D192B",
        tertiary: "#C98A2E",
        "on-tertiary": "#FFFFFF",
        "tertiary-container": "#FFDDB3",
        "on-tertiary-container": "#2D1600",
        error: "#BA1A1A",
        "on-error": "#FFFFFF",
      },
      borderRadius: {
        'm3-sm': '8px',
        'm3-md': '12px',
        'm3-lg': '16px',
        'm3-xl': '28px',
        'm3-full': '9999px',
      },
      fontFamily: {
        sans: ['Montserrat', 'system-ui', 'sans-serif'],
      },
    },
  },
  plugins: [],
}