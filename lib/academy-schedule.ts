/**
 * ตารางเรียนสด (ข้อมูลตัวอย่าง) — แต่ละรอบผูกกับหลักสูตรใน lib/training-programs.ts
 * วันที่เป็นรูปแบบ YYYY-MM-DD ตามเวลาไทย
 */
export type SessionMode = 'online' | 'onsite'

export interface LiveSession {
  id: string
  program: string // slug ของหลักสูตร
  title: string
  date: string
  time: string
  mode: SessionMode
  place: string
  seats: number
  price: number
  batch: number // รุ่นที่
}

export const LIVE_SESSIONS: LiveSession[] = [
  { id: 'p01', program: 'ai-for-research', title: 'AI for Research: ทบทวนวรรณกรรม', date: '2026-11-14', time: '09:00–12:00', mode: 'online', place: 'Zoom', seats: 100, price: 990, batch: 1 },
  { id: 'p02', program: 'ai-for-educators', title: 'AI for Educators สำหรับครู', date: '2026-11-18', time: '19:00–21:00', mode: 'online', place: 'Zoom', seats: 120, price: 0, batch: 1 },
  { id: 'p03', program: 'ai-agent-automation-workshop', title: 'AI Agent & Automation Workshop', date: '2026-11-21', time: '09:00–16:00', mode: 'onsite', place: 'ห้องอบรม LearnHub (ตัวอย่าง)', seats: 25, price: 4500, batch: 1 },
  { id: 'p04', program: 'ai-content-clip-creator', title: 'AI Content & Clip Creator', date: '2026-11-26', time: '19:00–21:00', mode: 'online', place: 'Zoom', seats: 80, price: 0, batch: 1 },
  { id: 'p05', program: 'ai-power-up-for-work', title: 'AI Power Up for Work รุ่นที่ 11', date: '2026-11-29', time: '09:00–16:00', mode: 'online', place: 'Zoom', seats: 80, price: 1900, batch: 1 },
  { id: 's01', program: 'ai-power-up-for-work', title: 'AI Power Up for Work รุ่นที่ 12', date: '2026-12-05', time: '09:00–16:00', mode: 'online', place: 'Zoom', seats: 80, price: 1900, batch: 2 },
  { id: 's02', program: 'ai-dashboard-in-1-day', title: 'AI Dashboard ใน 1 วัน', date: '2026-12-10', time: '09:00–16:00', mode: 'onsite', place: 'ห้องอบรม LearnHub (ตัวอย่าง)', seats: 30, price: 3500, batch: 1 },
  { id: 's03', program: 'ai-for-educators', title: 'AI for Educators สำหรับครู', date: '2026-12-12', time: '13:00–16:00', mode: 'online', place: 'Zoom', seats: 120, price: 0, batch: 2 },
  { id: 's04', program: 'ai-agent-automation-workshop', title: 'AI Agent & Automation Workshop', date: '2026-12-17', time: '09:00–16:00', mode: 'onsite', place: 'ห้องอบรม LearnHub (ตัวอย่าง)', seats: 25, price: 4500, batch: 2 },
  { id: 's05', program: 'ai-for-research', title: 'AI for Research: ทบทวนวรรณกรรม', date: '2026-12-19', time: '09:00–12:00', mode: 'online', place: 'Zoom', seats: 100, price: 990, batch: 2 },
  { id: 's06', program: 'copilot-gemini-for-organizations', title: 'Copilot & Gemini สำหรับองค์กร', date: '2027-01-09', time: '09:00–16:00', mode: 'online', place: 'Microsoft Teams', seats: 80, price: 1900, batch: 1 },
  { id: 's07', program: 'ai-content-clip-creator', title: 'AI Content & Clip Creator', date: '2027-01-16', time: '09:00–16:00', mode: 'onsite', place: 'ห้องอบรม LearnHub (ตัวอย่าง)', seats: 30, price: 3900, batch: 2 },
  { id: 's08', program: 'ai-for-leaders', title: 'AI for Leaders ผู้บริหาร', date: '2027-01-23', time: '13:00–16:00', mode: 'onsite', place: 'ห้องประชุมลูกค้า (ตัวอย่าง)', seats: 20, price: 0, batch: 1 },
  { id: 's09', program: 'ai-for-safety', title: 'AI for Safety งานความปลอดภัย', date: '2027-01-30', time: '09:00–16:00', mode: 'online', place: 'Zoom', seats: 80, price: 1500, batch: 1 },
  { id: 's10', program: 'ai-power-up-for-work', title: 'AI Power Up for Work รุ่นที่ 13', date: '2027-02-06', time: '09:00–16:00', mode: 'online', place: 'Zoom', seats: 80, price: 1900, batch: 3 },
  { id: 's11', program: 'ai-dashboard-in-1-day', title: 'AI Dashboard ใน 1 วัน', date: '2027-02-13', time: '09:00–16:00', mode: 'onsite', place: 'ห้องอบรม LearnHub (ตัวอย่าง)', seats: 30, price: 3500, batch: 2 },
  { id: 's12', program: 'ai-for-educators', title: 'AI for Educators สำหรับครู', date: '2027-02-20', time: '13:00–16:00', mode: 'online', place: 'Zoom', seats: 120, price: 0, batch: 3 },
]

export const MODE_LABEL: Record<SessionMode, string> = { online: 'เรียนสด ออนไลน์', onsite: 'เรียนสด ในสถานที่' }

/** วันนี้ตามเวลาไทย ในรูปแบบ YYYY-MM-DD */
export function todayBangkok(): string {
  return new Date(Date.now() + 7 * 3600_000).toISOString().slice(0, 10)
}

export function upcomingSessions(limit = 8): LiveSession[] {
  const today = todayBangkok()
  return LIVE_SESSIONS.filter((s) => s.date >= today).sort((a, b) => a.date.localeCompare(b.date)).slice(0, limit)
}

export function pastSessions(limit = 6): LiveSession[] {
  const today = todayBangkok()
  return LIVE_SESSIONS.filter((s) => s.date < today).sort((a, b) => b.date.localeCompare(a.date)).slice(0, limit)
}

export function thaiDate(iso: string): string {
  return new Date(`${iso}T00:00:00+07:00`).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: '2-digit', timeZone: 'Asia/Bangkok' })
}
