/** @type {import('tailwindcss').Config} */
module.exports = {
  content: [
    './app/**/*.{js,ts,jsx,tsx}',       // جميع ملفات مجلد app
    './components/**/*.{js,ts,jsx,tsx}' // جميع ملفات مجلد components
  ],
  safelist: ['ar', 'en'], // أسماء اللغات إذا استخدمت كـ class
  theme: {
    extend: {
      colors: {
        background: 'var(--background)',
        foreground: 'var(--foreground)',
      },
         fontFamily: {
  sans: [
    'Cairo',           // خط عربي عصري ومريح
    'Inter',           // الخط الإنجليزي المستخدم في Hostinger
    'Arial',           // fallback تقليدي
    'sans-serif',      // fallback عام
  ],
  mono: [
    'IBM Plex Mono',   // خط تقني ممتاز
    'monospace',       // fallback عام
  ],
}

    },
  },
  plugins: [],
  darkMode: 'media', // يفعّل الوضع الداكن حسب إعدادات الجهاز
};
