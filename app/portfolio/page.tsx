import type { Metadata } from 'next'
import { prisma } from '@/lib/db'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ContactBand } from '@/components/contact-band'
import { PageIntro } from '@/components/breadcrumb'
import { PortfolioList } from './portfolio-list'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'ผลงานการอบรม',
  description: 'ตัวอย่างการอบรมที่ทีมวิทยากร LearnHub จัดให้หน่วยงานต่าง ๆ',
}

export default async function PortfolioPage() {
  const items = await prisma.portfolioItem.findMany({ orderBy: { eventDate: 'desc' } })

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <PageIntro
        crumbs={[{ label: 'ผลงาน' }]}
        eyebrow="Portfolio"
        title="ผลงานการอบรม"
        description="การอบรมที่ผ่านมา แยกตามประเภทหน่วยงาน เลือกหมวดด้านล่างเพื่อดูเฉพาะกลุ่มที่สนใจ"
      />
      <main className="container-page py-10">
        <PortfolioList
          items={items.map((item) => ({ ...item, eventDate: item.eventDate.toISOString() }))}
        />
      </main>
      <ContactBand />
      <SiteFooter />
    </div>
  )
}
