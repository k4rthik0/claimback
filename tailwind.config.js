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
        background: "#FFFFFF",
        surface: "#FFFFFF",
        canvas: "#F8FAFC",
        dark: {
          950: "#050608",
          900: "#090A0F",
          800: "#12141C",
          700: "#1E222F",
          600: "#333A4D",
        },
        electric: {
          violet: "#6366F1",
          purple: "#7C3AED",
          indigo: "#4F46E5",
          lime: "#84CC16",
          limeLight: "#A3E635",
          limeGlow: "#D9F99D",
          amber: "#F59E0B",
          rose: "#E11D48",
          emerald: "#10B981",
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
        mono: [
          "JetBrains Mono",
          "ui-monospace",
          "SFMono-Regular",
          "Menlo",
          "Monaco",
          "Consolas",
          "monospace"
        ]
      },
      boxShadow: {
        'editorial-sm': '2px 2px 0px 0px #090A0F',
        'editorial': '4px 4px 0px 0px #090A0F',
        'editorial-lg': '6px 6px 0px 0px #090A0F',
        'editorial-lime': '4px 4px 0px 0px #84CC16',
        'editorial-violet': '4px 4px 0px 0px #6366F1',
        'soft': '0 2px 8px -2px rgba(9, 10, 15, 0.05), 0 1px 4px -1px rgba(9, 10, 15, 0.03)',
        'card': '0 4px 20px -4px rgba(9, 10, 15, 0.06), 0 2px 6px -2px rgba(9, 10, 15, 0.03)',
        'elevated': '0 16px 32px -6px rgba(9, 10, 15, 0.08), 0 6px 12px -3px rgba(9, 10, 15, 0.04)',
      },
      borderRadius: {
        'none': '0px',
        'sm': '0.25rem',
        'md': '0.375rem',
        'lg': '0.5rem',
        'xl': '0.75rem',
        '2xl': '1rem',
        '3xl': '1.5rem',
      }
    },
  },
  plugins: [],
};
