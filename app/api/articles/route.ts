import { NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

// รายการบทความที่เผยแพร่แล้ว ไม่ส่งเนื้อหาเต็มเพื่อให้หน้ารายการเบา
export async function GET() {
  try {
    const articles = await prisma.article.findMany({
      where: { published: true },
      orderBy: { publishedAt: 'desc' },
      select: { id: true, title: true, excerpt: true, category: true, publishedAt: true },
    })
    return NextResponse.json({ articles })
  } catch (error) {
    console.error('Failed to load articles:', error)
    return NextResponse.json({ error: 'โหลดบทความไม่สำเร็จ' }, { status: 500 })
  }
}
