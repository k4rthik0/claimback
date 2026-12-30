/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    "./src/pages/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/components/**/*.{js,ts,jsx,tsx,mdx}",
    "./src/app/**/*.{js,ts,jsx,tsx,mdx}",
  ],
  theme: {
    extend: {
      colors: {
        background: "#F7F7F5",
        surface: "#F7F7F5",
        canvas: "#F7F7F5",
        dark: {
          950: "#0A0A0A",
          900: "#111111",
          800: "#1C1C1E",
          700: "#2C2C2E",
          600: "#48484A",
        },
        electric: {
          violet: "#6FA8E8",
          purple: "#6FA8E8",
          indigo: "#4A86D8",
          lime: "#6FA8E8",
          limeLight: "#A9C8F2",
          limeGlow: "#E3ECFB",
          amber: "#B7791F",
          rose: "#C0392B",
          emerald: "#2E7D5B",
        }
      },
      fontFamily: {
        sans: [
          "Inter",
          "-apple-system",
          "BlinkMacSystemFont",
          "Segoe UI",
          "Roboto",
          "sans-serif",
        ],
        mono: ["Inter","-apple-system","BlinkMacSystemFont","Segoe UI","Roboto","sans-serif"]
      },
      boxShadow: {
        'editorial-sm': '0 2px 10px -2px rgba(0,0,0,0.08)',
        'editorial': '0 8px 30px -8px rgba(0,0,0,0.10), 0 2px 8px -2px rgba(0,0,0,0.05)',
        'editorial-lg': '0 16px 40px -12px rgba(0,0,0,0.14)',
        'editorial-lime': '0 8px 30px -8px rgba(111,168,232,0.35)',
        'editorial-violet': '0 8px 30px -8px rgba(111,168,232,0.35)',
        'soft': '0 2px 8px -2px rgba(0, 0, 0, 0.05), 0 1px 4px -1px rgba(0, 0, 0, 0.03)',
        'card': '0 4px 20px -4px rgba(0, 0, 0, 0.06), 0 2px 6px -2px rgba(0, 0, 0, 0.03)',
        'elevated': '0 16px 32px -6px rgba(0, 0, 0, 0.08), 0 6px 12px -3px rgba(0, 0, 0, 0.04)',
      },
      borderRadius: {
        'none': '0px',
        'sm': '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '1rem',
        '2xl': '1.5rem',
        '3xl': '2rem',
      }
    },
  },
  plugins: [],
};
