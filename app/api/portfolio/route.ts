import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

// สาธารณะ ไม่อ่านคุกกี้ จึงต้องบังคับให้เป็น dynamic (ดูหมายเหตุใน CLAUDE.md)
export const dynamic = 'force-dynamic'

export async function GET() {
  try {
    const items = await prisma.portfolioItem.findMany({ orderBy: { eventDate: 'desc' } })
    return NextResponse.json({ items })
  } catch (error) {
    console.error('Failed to load portfolio:', error)
    return NextResponse.json({ error: 'โหลดผลงานไม่สำเร็จ' }, { status: 500 })
  }
}
