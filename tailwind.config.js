/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        // ===== Base brand =====
        // Putih : #FAF8F5
        // Oren  : #E3A857
        // Ungu  : #493474

        // Surface (putih hangat)
        surface: "#FAF8F5",
        "surface-dim": "#EDE6DF",
        "surface-container-lowest": "#FFFFFF",
        "surface-container-low": "#F5F1EC",
        "surface-container": "#EFEAE3",
        "surface-container-high": "#E8E1D9",
        "surface-container-highest": "#E1D8CF",

        // Text
        "on-surface": "#1E1A17",
        "on-surface-variant": "#57504A",
        outline: "#8A8078",
        "outline-variant": "#D6CCC3",

        // Primary — Ungu #493474
        primary: "#493474",
        "on-primary": "#FFFFFF",
        "primary-container": "#E6DDF2",
        "on-primary-container": "#231040",

        // Secondary — turunan ungu (lebih lembut)
        secondary: "#635879",
        "on-secondary": "#FFFFFF",
        "secondary-container": "#E8E1F0",
        "on-secondary-container": "#1E1926",

        // Tertiary — Oren #E3A857
        tertiary: "#E3A857",
        "on-tertiary": "#2B1D06",
        "tertiary-container": "#FBEAD0",
        "on-tertiary-container": "#3A2708",

        // Error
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