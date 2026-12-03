import type { Config } from 'tailwindcss'
import plugin from 'tailwindcss/plugin'

// ธีมสองโหมด (มืด = ค่าเริ่มต้น, สว่าง = html.light) สลับด้วยปุ่มบนแถบเมนู
//
// ทุกหน้าเขียนด้วยคลาส slate / white / brand อยู่แล้ว จึงให้สีเหล่านั้นอ่านค่าจาก
// ตัวแปร CSS แทนค่าตายตัว เปลี่ยนโหมดแล้วทั้งเว็บเปลี่ยนตามโดยไม่ต้องแก้ทีละหน้า
// slate ไล่ "จากพื้นหลังไปตัวอักษร" เสมอ (50 = พื้นหลัง, 900 = ตัวอักษรเข้มที่สุดบนพื้นนั้น)

type Scale = Record<string, string>

const SHADES = ['50', '100', '200', '300', '400', '500', '600', '700', '800', '900', '950']
const TONES = ['red', 'rose', 'amber', 'emerald', 'teal', 'sky'] as const

const dark = {
  surface: '#241d16',
  alt: '#1f1914',
  band: '#2b2723',
  brand: ['#2b211a', '#3d2a1c', '#5a3a22', '#8a5530', '#d97a3a', '#f5924e', '#f5924e', '#e0762f', '#c2540f', '#a4460b', '#15110e'],
  brandText: { 600: '#f5843a', 700: '#f7a877', 800: '#f9b88d', 900: '#fbc8a4' },
  slate: ['#1a1613', '#2b211a', '#372a1e', '#4f3f31', '#8c7f72', '#a99c8f', '#c7bbae', '#d9cec2', '#ebe3da', '#f4ede4', '#0f0c0a'],
  tones: {
    red: ['#3a1d1b', '#6b322d', '#fca5a5'],
    rose: ['#3a1c24', '#6b2f3f', '#fda4af'],
    amber: ['#38290f', '#6a4c17', '#fcd34d'],
    emerald: ['#12301f', '#1f5737', '#6ee7b7'],
    teal: ['#10302d', '#1c5752', '#5eead4'],
    sky: ['#122c3d', '#1f4d6b', '#7dd3fc'],
  },
  shadowCard: '0 1px 2px rgba(0,0,0,0.25), 0 1px 3px rgba(0,0,0,0.3)',
  shadowRaised: '0 10px 30px rgba(0,0,0,0.3)',
}

const light = {
  surface: '#ffffff',
  alt: '#f6f1ea',
  band: '#efe8df',
  brand: ['#fff7ed', '#ffedd5', '#fed7aa', '#fdba74', '#fb923c', '#f97316', '#f08a43', '#e0762f', '#c2540f', '#a4460b', '#15110e'],
  brandText: { 600: '#c2540f', 700: '#b14a0b', 800: '#9a3f0b', 900: '#7c330a' },
  slate: ['#faf8f5', '#f3efea', '#e6e0d8', '#d3cbc1', '#a39a8f', '#7a7066', '#5c534a', '#443d36', '#2e2925', '#1c1815', '#0c0a09'],
  tones: {
    red: ['#fef2f2', '#fecaca', '#b91c1c'],
    rose: ['#fff1f2', '#fecdd3', '#be123c'],
    amber: ['#fffbeb', '#fde68a', '#b45309'],
    emerald: ['#ecfdf5', '#a7f3d0', '#047857'],
    teal: ['#f0fdfa', '#99f6e4', '#0f766e'],
    sky: ['#f0f9ff', '#bae6fd', '#0369a1'],
  },
  shadowCard: '0 1px 2px rgba(28,24,21,0.05), 0 1px 3px rgba(28,24,21,0.08)',
  shadowRaised: '0 2px 4px rgba(28,24,21,0.05), 0 8px 24px rgba(28,24,21,0.1)',
}

// สีของ Academy โหมดสว่าง: ขาว-ครีม-ส้มตามต้นแบบ (พื้นขาว เส้นขอบครีม ตัวอักษรน้ำตาลเข้ม ปุ่มส้มตัวอักษรขาว)
const academyLight = {
  ...light,
  alt: '#fdf6f0',
  band: '#fbe9db',
  brand: ['#fff7ed', '#fdeee2', '#fbe9db', '#f9c9a3', '#f9a86b', '#f7964f', '#f5843a', '#e0762f', '#c2540f', '#a4460b', '#ffffff'],
  brandText: { 600: '#e0762f', 700: '#c2540f', 800: '#a4460b', 900: '#8f3c0a' },
  slate: ['#ffffff', '#fbf4ee', '#efe3d7', '#e2d3c4', '#b3a89d', '#8a8077', '#6b625a', '#4a443d', '#3a342f', '#2b2723', '#16130f'],
}

const rgb = (hex: string) => {
  const n = parseInt(hex.slice(1), 16)
  return `${(n >> 16) & 255} ${(n >> 8) & 255} ${n & 255}`
}

function vars(theme: typeof dark) {
  const out: Record<string, string> = {
    '--surface': rgb(theme.surface),
    '--alt': rgb(theme.alt),
    '--band': rgb(theme.band),
    '--shadow-card': theme.shadowCard,
    '--shadow-raised': theme.shadowRaised,
  }
  SHADES.forEach((shade, i) => {
    out[`--brand-${shade}`] = rgb(theme.brand[i])
    out[`--slate-${shade}`] = rgb(theme.slate[i])
  })
  for (const [shade, hex] of Object.entries(theme.brandText)) out[`--brand-text-${shade}`] = rgb(hex)
  for (const tone of TONES) {
    const [bg, line, text] = theme.tones[tone]
    out[`--${tone}-bg`] = rgb(bg)
    out[`--${tone}-line`] = rgb(line)
    out[`--${tone}-text`] = rgb(text)
  }
  return out
}

const v = (name: string) => `rgb(var(--${name}) / <alpha-value>)`
const scale = (prefix: string): Scale =>
  Object.fromEntries(SHADES.map((shade) => [shade, v(`${prefix}-${shade}`)]))
const tone = (kind: 'bg' | 'line' | 'text', shades: string[]) =>
  Object.fromEntries(
    TONES.map((t) => [t, Object.fromEntries(shades.map((s) => [s, v(`${t}-${kind}`)]))])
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
        brand: scale('brand'),
        slate: scale('slate'),
        ink: v('slate-900'),
        primary: v('brand-600'),
        success: '#22c55e',
        warning: '#f59e0b',
        danger: '#ef4444',
      },
      backgroundColor: { white: v('surface'), alt: v('alt'), band: v('band'), ...tone('bg', ['50']) },
      borderColor: tone('line', ['200', '300']),
      ringColor: tone('line', ['200', '300']),
      textColor: {
        brand: Object.fromEntries(['600', '700', '800', '900'].map((s) => [s, v(`brand-text-${s}`)])),
        ...tone('text', ['700', '800', '900']),
      },
      boxShadow: {
        card: 'var(--shadow-card)',
        raised: 'var(--shadow-raised)',
      },
      borderRadius: {
        lg: '0.68rem',
        xl: '1rem',
        '2xl': '1.6rem',
      },
    },
  },
  plugins: [
    plugin(({ addBase }) => {
      addBase({
        ':root': { ...vars(dark), colorScheme: 'dark' },
        'html.light': { ...vars(light), colorScheme: 'light' },
        // Academy มีธีมของตัวเอง ครอบไว้ที่ตัวห่อหน้า /academy
        '.academy-light': { ...vars(academyLight), colorScheme: 'light' },
        '.academy-dark': { ...vars(dark), colorScheme: 'dark' },
      })
    }),
  ],
}
export default config
