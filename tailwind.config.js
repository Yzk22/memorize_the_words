/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{js,ts,jsx,tsx}'],
  theme: {
    extend: {
      fontFamily: {
        serif: ['Georgia', 'Cambria', '"Times New Roman"', 'serif'],
        sans: ['"Inter"', '"PingFang SC"', '"Microsoft YaHei"', 'system-ui', 'sans-serif'],
      },
      colors: {
        paper: '#FAF8F5',
        ink: '#1E2430',
        indigoDeep: '#334195',
        sage: '#1F7A6E',
        amberWarm: '#C97A2B',
      },
    },
  },
  plugins: [],
};
