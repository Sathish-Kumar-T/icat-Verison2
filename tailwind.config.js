/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        icat: {
          blue: '#1D4ED8',
          royal: '#1D4ED8',
          dark: '#102B5C',
          midnight: '#0B1C3D',
          footer: '#08142B',
          accent: '#3B82F6',
          red: '#EB2030',
          sky: '#EFF6FF',
          lavender: '#EEF2FF',
          indigo: '#4F46E5',
          violet: '#6D28D9',
          ink: '#0F172A',
          slate: '#475569',
          line: '#DCE4F2'
        }
      },
      fontFamily: {
        display: ['"Instrument Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Instrument Sans"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
