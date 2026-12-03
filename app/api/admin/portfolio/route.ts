import { NextRequest, NextResponse } from 'next/server'
import { Prisma } from '@prisma/client'
import { prisma } from '@/lib/db'
import { requireAdmin } from '@/lib/auth-middleware'
import { parsePortfolioInput } from '@/lib/site-content-input'

export async function GET(request: NextRequest) {
  const authError = await requireAdmin(request)
  if (authError) return authError

  const items = await prisma.portfolioItem.findMany({ orderBy: { eventDate: 'desc' } })
  return NextResponse.json({ items })
}

export async function POST(request: NextRequest) {
  const authError = await requireAdmin(request)
  if (authError) return authError

  try {
    const parsed = parsePortfolioInput(await request.json(), false)
    if (parsed.error) return NextResponse.json({ error: parsed.error }, { status: 400 })

    const item = await prisma.portfolioItem.create({
      data: parsed.data as Prisma.PortfolioItemCreateInput,
    })
    return NextResponse.json({ item }, { status: 201 })
  } catch (error) {
    console.error('Failed to create portfolio item:', error)
    return NextResponse.json({ error: 'บันทึกผลงานไม่สำเร็จ' }, { status: 500 })
  }
}
