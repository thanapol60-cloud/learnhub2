import { NextRequest, NextResponse } from 'next/server'
import { prisma } from '@/lib/db'

export const dynamic = 'force-dynamic'

export async function GET(_request: NextRequest, { params }: { params: { id: string } }) {
  try {
    const article = await prisma.article.findFirst({
      where: { id: params.id, published: true },
    })
    if (!article) {
      return NextResponse.json({ error: 'ไม่พบบทความ' }, { status: 404 })
    }
    return NextResponse.json({ article })
  } catch (error) {
    console.error('Failed to load article:', error)
    return NextResponse.json({ error: 'โหลดบทความไม่สำเร็จ' }, { status: 500 })
  }
}
