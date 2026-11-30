/** @type {import('tailwindcss').Config} */
export default {
  content: ['./index.html', './src/**/*.{ts,tsx}'],
  darkMode: ['selector', '[data-theme="dark"]'],
  theme: { extend: {} },
  // Preflight dimatikan agar tampilan desain asli TRUSTCAP tidak berubah.
  corePlugins: { preflight: false },
  plugins: [],
}
