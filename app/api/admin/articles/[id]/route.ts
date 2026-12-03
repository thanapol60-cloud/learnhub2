import { NextRequest, NextResponse } from 'next/server'
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/db'
import { requireAdmin } from '@/lib/auth-middleware'
import { parseArticleInput } from '@/lib/site-content-input'

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const authError = await requireAdmin(request)
  if (authError) return authError

  try {
    const body = await request.json()
    const parsed = parseArticleInput(body, true)
    if (parsed.error) return NextResponse.json({ error: parsed.error }, { status: 400 })

    const existing = await prisma.article.findUnique({ where: { id: params.id } })
    if (!existing) return NextResponse.json({ error: 'ไม่พบบทความ' }, { status: 404 })

    // เปลี่ยนจากร่างเป็นเผยแพร่ ให้วันที่เผยแพร่เป็นวันนี้
    const data = { ...parsed.data } as Prisma.ArticleUpdateInput
    if (parsed.data?.published === true && !existing.published) data.publishedAt = new Date()

    const article = await prisma.article.update({ where: { id: params.id }, data })
    return NextResponse.json({ article })
  } catch (error) {
    console.error('Failed to update article:', error)
    return NextResponse.json({ error: 'แก้ไขบทความไม่สำเร็จ' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const authError = await requireAdmin(request)
  if (authError) return authError

  const result = await prisma.article.deleteMany({ where: { id: params.id } })
  if (result.count === 0) return NextResponse.json({ error: 'ไม่พบบทความ' }, { status: 404 })
  return NextResponse.json({ ok: true })
}
