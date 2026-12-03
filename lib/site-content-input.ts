import { isArticleCategory, isPortfolioCategory } from './portfolio'

// ตรวจข้อมูลจากฟอร์มผู้ดูแล ใช้ร่วมกันทั้งตอนสร้าง (POST) และแก้ไข (PATCH)
// partial = true คือ PATCH: ช่องที่ไม่ได้ส่งมาจะไม่ถูกแตะ

type Result<T> = { data: T; error?: undefined } | { data?: undefined; error: string }

const text = (value: unknown, max: number) =>
  typeof value === 'string' ? value.trim().slice(0, max) : undefined


// รับเฉพาะพาธภายในเว็บ (/images/...) หรือ https:// ป้องกัน javascript: และค่าแปลก ๆ
function imagePath(value: unknown): string | null | 'invalid' {
  const v = text(value, 500)
  if (!v) return null
  if (/^\/[A-Za-z0-9/_.-]+$/.test(v) || /^https:\/\/[^\s"'<>]+$/.test(v)) return v
  return 'invalid'
}

export function parsePortfolioInput(body: Record<string, unknown>, partial: boolean): Result<Record<string, unknown>> {
  const data: Record<string, unknown> = {}

  if (body.title !== undefined || !partial) {
    const title = text(body.title, 200)
    if (!title) return { error: 'กรุณากรอกชื่อผลงาน' }
    data.title = title
  }
  if (body.organization !== undefined || !partial) {
    const organization = text(body.organization, 200)
    if (!organization) return { error: 'กรุณากรอกชื่อหน่วยงาน' }
    data.organization = organization
  }
  if (body.category !== undefined || !partial) {
    if (!isPortfolioCategory(body.category)) return { error: 'หมวดไม่ถูกต้อง' }
    data.category = body.category
  }
  if (body.eventDate !== undefined || !partial) {
    const date = new Date(String(body.eventDate ?? ''))
    if (Number.isNaN(date.getTime())) return { error: 'วันที่ไม่ถูกต้อง' }
    data.eventDate = date
  }
  if (body.location !== undefined) data.location = text(body.location, 200) || null
  if (body.description !== undefined) data.description = text(body.description, 5000) || null
  if (body.attendees !== undefined) {
    if (body.attendees === null || body.attendees === '') {
      data.attendees = null
    } else {
      const n = Number(body.attendees)
      if (!Number.isInteger(n) || n < 0 || n > 100000) return { error: 'จำนวนผู้เข้าอบรมไม่ถูกต้อง' }
      data.attendees = n
    }
  }
  if (body.imageUrl !== undefined) {
    const img = imagePath(body.imageUrl)
    if (img === 'invalid') return { error: 'พาธรูปต้องขึ้นต้นด้วย / หรือ https://' }
    data.imageUrl = img
  }
  return { data }
}

export function parseArticleInput(body: Record<string, unknown>, partial: boolean): Result<Record<string, unknown>> {
  const data: Record<string, unknown> = {}

  if (body.title !== undefined || !partial) {
    const title = text(body.title, 200)
    if (!title) return { error: 'กรุณากรอกชื่อบทความ' }
    data.title = title
  }
  if (body.content !== undefined || !partial) {
    const content = text(body.content, 100000)
    if (!content) return { error: 'กรุณากรอกเนื้อหา' }
    data.content = content
  }
  if (body.excerpt !== undefined || !partial) {
    // ไม่กรอกเกริ่นนำ ใช้ย่อหน้าแรกของเนื้อหาแทน
    const excerpt =
      text(body.excerpt, 500) ||
      String(data.content ?? '').split(/\n\s*\n/)[0]?.replace(/^##\s*/, '').slice(0, 300)
    if (!excerpt) return { error: 'กรุณากรอกเกริ่นนำ' }
    data.excerpt = excerpt
  }
  if (body.category !== undefined || !partial) {
    data.category = isArticleCategory(body.category) ? body.category : 'general'
  }
  if (body.published !== undefined) data.published = Boolean(body.published)
  if (body.imageUrl !== undefined) {
    const img = imagePath(body.imageUrl)
    if (img === 'invalid') return { error: 'พาธรูปต้องขึ้นต้นด้วย / หรือ https://' }
    data.imageUrl = img
  }
  return { data }
}
