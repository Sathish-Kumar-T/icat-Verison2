/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      colors: {
        icat: {
          blue: '#1746A2',
          dark: '#102B5C',
          midnight: '#0B1C3D',
          footer: '#08142B',
          accent: '#3478F6',
          red: '#EB2030',
          sky: '#EEF4FF',
          lavender: '#F3EEFF',
          indigo: '#6366F1',
          violet: '#7C3AED',
          ink: '#0F172A',
          slate: '#5A6578',
          line: '#DCE4F2'
        }
      },
      fontFamily: {
        display: ['"Plus Jakarta Sans"', 'system-ui', 'sans-serif'],
        sans: ['"Inter"', 'system-ui', 'sans-serif']
      }
    }
  },
  plugins: []
};
