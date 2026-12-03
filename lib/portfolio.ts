// หมวดของผลงานการอบรม ใช้ทั้งปุ่มกรองหน้า /portfolio และฟอร์มของผู้ดูแล
export const PORTFOLIO_CATEGORIES = {
  government: 'หน่วยงานภาครัฐ',
  corporate: 'องค์กรเอกชน',
  university: 'มหาวิทยาลัย',
  school: 'โรงเรียน',
  general: 'บุคคลทั่วไป',
} as const

export type PortfolioCategory = keyof typeof PORTFOLIO_CATEGORIES

export const PORTFOLIO_CATEGORY_KEYS = Object.keys(PORTFOLIO_CATEGORIES) as PortfolioCategory[]

export function isPortfolioCategory(value: unknown): value is PortfolioCategory {
  return typeof value === 'string' && value in PORTFOLIO_CATEGORIES
}

// หมวดของบทความ
export const ARTICLE_CATEGORIES = {
  general: 'ทั่วไป',
  english: 'ภาษาอังกฤษ',
  math: 'คณิตศาสตร์',
  science: 'วิทยาศาสตร์',
  training: 'การจัดอบรม',
} as const

export type ArticleCategory = keyof typeof ARTICLE_CATEGORIES

export function isArticleCategory(value: unknown): value is ArticleCategory {
  return typeof value === 'string' && value in ARTICLE_CATEGORIES
}

export function formatThaiDate(value: string | Date) {
  return new Date(value).toLocaleDateString('th-TH', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  })
}
