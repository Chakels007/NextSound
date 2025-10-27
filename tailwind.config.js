/** @type {import('tailwindcss').Config} */
export default {
  content: [
    "./index.html",
    "./src/**/*.{js,ts,jsx,tsx}",
  ],
  darkMode: 'class',
  theme: {
    extend: {
      colors: {
        // NextWork Brand Colors
        'nextwork-paper': '#F8F5F1',      // Light background
        'nextwork-leather': '#1B1918',    // Dark background
        'sand': '#E5DCC7',                // Subtle highlights
        'plum': '#965ECD',                // Primary actions
        'cornflower': '#308DED',           // Secondary actions
        'canary': '#FEDD2D',              // Warnings
        'pumpkin': '#FA8A45',             // Success states
        'emerald': '#12CCA6',             // Special features
        
        // Legacy colors for compatibility (keeping for transition)
        'deep-dark': '#1B1918',           // NextWork Leather
        'card-dark': '#1A1A1A',
        'hover-gray': '#282828',
        'accent-orange': '#FA8A45',        // Pumpkin
        'success-green': '#12CCA6',        // Emerald
        'warning-amber': '#FEDD2D',        // Canary
        'spotify-green': '#12CCA6',        // Using Emerald
        'text-primary': '#FFFFFF',
        'text-secondary': '#B3B3B3',
        'text-muted': '#6B7280',
      },
      fontFamily: {
        'nunito': ['Nunito', 'sans-serif'],
        'roboto': ['Roboto', 'sans-serif'],
        'roboto-condensed': ['Roboto Condensed', 'sans-serif'],
        'montserrat': ['Montserrat', 'sans-serif'],
      },
      boxShadow: {
        'plum-glow': '0 0 20px rgb(150, 94, 205, 0.3)',
        'cornflower-glow': '0 0 24px rgb(48, 141, 237, 0.25)',
        'emerald-glow': '0 0 20px rgb(18, 204, 166, 0.3)',
        'card-elevated': '0 8px 32px rgba(0, 0, 0, 0.12)',
        'card-hover': '0 16px 48px rgba(0, 0, 0, 0.15)',
        // Legacy shadows for compatibility
        'spotify-glow': '0 0 20px rgb(18, 204, 166, 0.3)',
        'accent-glow': '0 0 24px rgb(250, 138, 69, 0.25)',
      },
      screens: {
        'xs': '380px',
      },
    },
  },
  plugins: [],
}
