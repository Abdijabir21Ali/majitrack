/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  theme: {
    extend: {
      colors: {
        navy: '#12304A',
        teal: '#0D9488',
        background: '#F5F8FA',
      },
    },
  },
  plugins: [],
}
