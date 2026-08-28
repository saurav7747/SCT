module.exports = {
  content: ["./index.html", "./src/**/*.{ts,tsx,js,jsx}"] ,
  theme: {
    extend: {
      colors: {
        background: '#0F172A',
        card: '#1E293B',
        primaryText: '#E2E8F0',
        secondaryText: '#94A3B8',
        accent: '#3B82F6'
      },
      borderRadius: {
        xl: '12px'
      }
    }
  },
  plugins: []
}
