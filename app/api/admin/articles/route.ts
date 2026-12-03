import { NextRequest, NextResponse } from 'next/server'
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/db'
import { requireAdmin } from '@/lib/auth-middleware'
import { parseArticleInput } from '@/lib/site-content-input'

// ผู้ดูแลเห็นทุกบทความ รวมฉบับร่างที่ยังไม่เผยแพร่
export async function GET(request: NextRequest) {
  const authError = await requireAdmin(request)
  if (authError) return authError

  const articles = await prisma.article.findMany({ orderBy: { publishedAt: 'desc' } })
  return NextResponse.json({ articles })
}

export async function POST(request: NextRequest) {
  const authError = await requireAdmin(request)
  if (authError) return authError

  try {
    const parsed = parseArticleInput(await request.json(), false)
    if (parsed.error) return NextResponse.json({ error: parsed.error }, { status: 400 })

    const article = await prisma.article.create({
      data: parsed.data as Prisma.ArticleCreateInput,
    })
    return NextResponse.json({ article }, { status: 201 })
  } catch (error) {
    console.error('Failed to create article:', error)
    return NextResponse.json({ error: 'บันทึกบทความไม่สำเร็จ' }, { status: 500 })
  }
}
