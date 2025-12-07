module.exports = {
  content: [
    './pages/**/*.{js,ts,jsx,tsx}',
    './components/**/*.{js,ts,jsx,tsx}',
  ],
  darkMode: 'class',
  theme: {
    extend: {
      animation: {
        'pulse-glow': 'pulse-glow 2s ease-in-out infinite',
        'spin-slow': 'spin 3s linear infinite',
        'bounce-slow': 'bounce 2s infinite',
        'ping-fast': 'ping 1s cubic-bezier(0, 0, 0.2, 1) infinite',
      },
      keyframes: {
        'pulse-glow': {
          '0%, 100%': { 
            opacity: 1,
            boxShadow: '0 0 20px rgba(6, 182, 212, 0.5)'
          },
          '50%': { 
            opacity: 0.7,
            boxShadow: '0 0 40px rgba(6, 182, 212, 0.8)'
          },
        }
      },
      backgroundImage: {
        'cyber-gradient': 'linear-gradient(135deg, #0ea5e9 0%, #10b981 100%)',
        'dark-gradient': 'linear-gradient(to bottom right, #111827, #000000, #1e3a8a)',
        'rainbow-gradient': 'linear-gradient(90deg, #ff0000, #ff9900, #ffff00, #00ff00, #00ffff, #0000ff, #9900ff)',
      },
      colors: {
        'cyber-cyan': '#06b6d4',
        'cyber-emerald': '#10b981',
        'cyber-purple': '#8b5cf6',
        'cyber-pink': '#ec4899',
        'dark-bg': '#0f172a',
      }
    }
  },
  plugins: [],
}