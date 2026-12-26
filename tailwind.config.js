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
        brown: {
          950: '#140C09', // Deepest Espresso
          900: '#1F130E', // Dark Mocha
          850: '#2A1A14', // Card Background
          800: '#38231B', // Container border/hover
          700: '#4F3227', // Muted wood
          600: '#6E4738', // Secondary element
          500: '#8E5B47', // Muted Terracotta
          400: '#AE715A', // Warm Tan
          300: '#C88D51', // Primary Warm Bronze
          200: '#DBA873', // Light Gold Bronze
          100: '#EBD9C6', // Warm Sand Text
          50: '#F7EFE7',  // Soft Beige Cream
        },
        gold: {
          500: '#D4AF37',
          400: '#F3E5AB',
          600: '#AA820A'
        },
        accent: {
          terracotta: '#D46A43',
          warmGreen: '#2D5E40',
          warmRed: '#8B2626'
        }
      },
      fontFamily: {
        sans: ['Inter', 'sans-serif'],
        urdu: ['Noto Nastaliq Urdu', 'Noto Sans Arabic', 'Urdu Typesetting', 'Tahoma', 'sans-serif'],
      },
      boxShadow: {
        'brown-glow': '0 0 25px -5px rgba(200, 141, 81, 0.25)',
        'mocha-glass': '0 8px 32px 0 rgba(15, 8, 5, 0.37)',
      }
    },
  },
  plugins: [],
};
