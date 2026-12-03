import { NextResponse } from 'next/server'
import { loadAcademyCourses } from '@/lib/academy-courses'

// ข้อมูลการ์ดคอร์สสำหรับหน้าตะกร้าและรายการโปรด (อ่านจากฐานข้อมูลทุกครั้ง)
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    return NextResponse.json({ courses: await loadAcademyCourses() })
  } catch (error) {
    console.error('Failed to load academy courses:', error)
    return NextResponse.json({ error: 'โหลดคอร์สไม่สำเร็จ' }, { status: 500 })
  }
}
