import { NextRequest, NextResponse } from 'next/server'
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/db'
import { requireAdmin } from '@/lib/auth-middleware'
import { parsePortfolioInput } from '@/lib/site-content-input'

export async function PATCH(request: NextRequest, { params }: { params: { id: string } }) {
  const authError = await requireAdmin(request)
  if (authError) return authError

  try {
    const parsed = parsePortfolioInput(await request.json(), true)
    if (parsed.error) return NextResponse.json({ error: parsed.error }, { status: 400 })

    const existing = await prisma.portfolioItem.findUnique({ where: { id: params.id } })
    if (!existing) return NextResponse.json({ error: 'ไม่พบผลงาน' }, { status: 404 })

    const item = await prisma.portfolioItem.update({ where: { id: params.id }, data: parsed.data as Prisma.PortfolioItemUpdateInput })
    return NextResponse.json({ item })
  } catch (error) {
    console.error('Failed to update portfolio item:', error)
    return NextResponse.json({ error: 'แก้ไขผลงานไม่สำเร็จ' }, { status: 500 })
  }
}

export async function DELETE(request: NextRequest, { params }: { params: { id: string } }) {
  const authError = await requireAdmin(request)
  if (authError) return authError

  const result = await prisma.portfolioItem.deleteMany({ where: { id: params.id } })
  if (result.count === 0) return NextResponse.json({ error: 'ไม่พบผลงาน' }, { status: 404 })
  return NextResponse.json({ ok: true })
}
