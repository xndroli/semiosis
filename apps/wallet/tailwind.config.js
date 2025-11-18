/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
    './app/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      colors: {
        // Cyberpunk Jurist theme colors (to be used in Epic 2)
        'neon-cyan': '#00ffff',
        'neon-magenta': '#ff00ff',
        'deep-purple': '#1a0033',
      },
    },
  },
  plugins: [],
};
