/** @type {import('tailwindcss').Config} */

@import "tailwindcss/base";
@import "tailwindcss/components";
@import "tailwindcss/utilities";
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        munchezz: {
          blue: '#1E56D8',
          red: '#E02424',
          green: '#10A37F',
          white: '#FFFFFF',
          offwhite: '#FAFBFC',
          lightgray: '#E6EDF3',
          midgray: '#9AA6B2',
          dark: '#0F1724'
        },
        // Keeping existing semantic aliases mapped to new palette where appropriate
        primary: '#1E56D8', // Munchezz Blue
        secondary: '#E02424', // Munchezz Red
        accent: '#10A37F', // Munchezz Green
        success: '#10A37F',
        error: '#E02424',
        neutral: {
          white: '#FFFFFF',
          light: '#FAFBFC',
          gray: '#9AA6B2',
          dark: '#0F1724',
        },
      },
      borderRadius: {
        'xl': '12px',
      },
      boxShadow: {
        'subtle': '0 1px 2px 0 rgba(0, 0, 0, 0.05)',
        'premium': '0 4px 6px -1px rgba(0, 0, 0, 0.1), 0 2px 4px -1px rgba(0, 0, 0, 0.06)',
      }
    },
  },
  plugins: [],
}
