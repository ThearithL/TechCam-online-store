/** TechCam design tokens (Navy #0F172A, Blue #2563EB, Cyan #06B6D4 match Tailwind blue-600 / cyan-500) */
export default {
  content: ['./index.html', './src/**/*.{vue,js}'],
  theme: {
    screens: { xs: '480px', sm: '640px', md: '768px', lg: '1024px', xl: '1280px', '2xl': '1536px' },
    extend: {
      colors: { navy: { 800: '#1E293B', 900: '#0F172A' } },
      fontFamily: { sans: ['Inter', 'Noto Sans Khmer', 'system-ui', 'sans-serif'] },
      boxShadow: {
        card: '0 1px 2px rgba(15,23,42,.06)',
        hover: '0 4px 12px rgba(15,23,42,.08)',
        overlay: '0 16px 40px rgba(15,23,42,.14)'
      }
    }
  },
  plugins: []
}
