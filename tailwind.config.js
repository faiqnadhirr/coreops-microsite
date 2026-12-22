export default {
  content: ['./src/index.html', './src/404.html', './src/js/**/*.js', './src/data/**/*.js'],
  theme: {
    extend: {
      fontFamily: {
        sans: ['Inter', 'system-ui', 'sans-serif'],
        display: ['"Space Grotesk"', 'Inter', 'sans-serif'],
        mono: ['"JetBrains Mono"', 'monospace'],
      },
      colors: { canvas: '#060b14', surface: '#0b1322', elevated: '#111c30', accentCyan: '#00d2ff', accentSky: '#38bdf8', accentBlue: '#0284c7' },
    },
  },
};
