import type { Config } from 'tailwindcss'

// ธีมเข้มโทนอุ่น ปุ่มสีส้ม
//
// ทุกหน้าเขียนด้วยคลาส slate / white / brand อยู่แล้ว จึงเปลี่ยนธีมทั้งเว็บได้ที่นี่
// โดยกำหนดความหมายของสีใหม่: slate ไล่กลับด้าน (50 = พื้นหลังเข้ม, 900 = ตัวอักษรสว่าง)

const surface = '#241e19'

// กล่องสถานะ (สำเร็จ/เตือน/ผิดพลาด) บนพื้นเข้ม: พื้นเข้มอมสี ตัวอักษรสว่าง
const tones = {
  red: { bg: '#3a1d1b', line: '#6b322d', text: '#fca5a5' },
  rose: { bg: '#3a1c24', line: '#6b2f3f', text: '#fda4af' },
  amber: { bg: '#38290f', line: '#6a4c17', text: '#fcd34d' },
  emerald: { bg: '#12301f', line: '#1f5737', text: '#6ee7b7' },
  teal: { bg: '#10302d', line: '#1c5752', text: '#5eead4' },
  sky: { bg: '#122c3d', line: '#1f4d6b', text: '#7dd3fc' },
}

const toneBackground = Object.fromEntries(
  Object.entries(tones).map(([name, t]) => [name, { 50: t.bg }])
)
const toneLine = Object.fromEntries(
  Object.entries(tones).map(([name, t]) => [name, { 200: t.line, 300: t.line }])
)
const toneText = Object.fromEntries(
  Object.entries(tones).map(([name, t]) => [name, { 700: t.text, 800: t.text, 900: t.text }])
)

const config: Config = {
  content: [
    './app/**/*.{js,ts,jsx,tsx,mdx}',
    './pages/**/*.{js,ts,jsx,tsx,mdx}',
    './components/**/*.{js,ts,jsx,tsx,mdx}',
  ],
  theme: {
    extend: {
      fontFamily: {
        sans: ['var(--font-sans)', 'system-ui', 'sans-serif'],
      },
      colors: {
        // ส้ม — สีหลักของปุ่มและจุดเน้น
        brand: {
          50: '#2e2118',
          100: '#3d2a1c',
          200: '#5a3a22',
          300: '#8a5530',
          400: '#d97a3a',
          500: '#f5924e',
          600: '#f5924e',
          700: '#e0762f',
          800: '#c2540f',
          900: '#a4460b',
          950: '#15110e',
        },
        slate: {
          50: '#1a1511',
          100: '#2e2721',
          200: '#3a322b',
          300: '#4f453c',
          400: '#8c7f72',
          500: '#a99c8f',
          600: '#c7bbae',
          700: '#dbd1c6',
          800: '#ebe3da',
          900: '#f7f1ea',
          950: '#0f0c0a',
        },
        ink: '#f7f1ea',
        primary: '#f5924e',
        success: '#4ade80',
        warning: '#fbbf24',
        danger: '#f87171',
      },
      backgroundColor: {
        white: surface,
        ...toneBackground,
      },
      borderColor: toneLine,
      ringColor: toneLine,
      textColor: {
        brand: {
          600: '#f5924e',
          700: '#f7a266',
          800: '#f9b27f',
          900: '#fbc29a',
        },
        ...toneText,
      },
      boxShadow: {
        card: '0 1px 2px rgba(0, 0, 0, 0.25), 0 1px 3px rgba(0, 0, 0, 0.3)',
        raised: '0 2px 4px rgba(0, 0, 0, 0.3), 0 8px 24px rgba(0, 0, 0, 0.4)',
      },
      borderRadius: {
        lg: '0.625rem',
        xl: '1rem',
      },
    },
  },
  plugins: [],
}
export default config
