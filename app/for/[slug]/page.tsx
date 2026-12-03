import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { prisma } from '@/lib/db'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageIntro } from '@/components/breadcrumb'
import { ContactBand } from '@/components/contact-band'
import { findAudience, findTopic } from '@/lib/speaking-topics'
import { formatThaiDate } from '@/lib/portfolio'

export const dynamic = 'force-dynamic'

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const a = findAudience(params.slug)
  return a ? { title: a.title, description: a.intro } : { title: 'ไม่พบหน้า' }
}

export default async function AudiencePage({ params }: { params: { slug: string } }) {
  const audience = findAudience(params.slug)
  if (!audience) notFound()

  const works = await prisma.portfolioItem.findMany({
    where: { category: { in: audience.categories } },
    orderBy: { eventDate: 'desc' },
  })
  const organizations = Array.from(new Set(works.map((w) => w.organization)))
  const topics = audience.topics.map(findTopic).filter((t) => t !== undefined)

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <PageIntro
        crumbs={[{ label: audience.label }]}
        title={audience.title}
        description={`ทีมวิทยากร LearnHub เคยอบรมให้กลุ่ม${audience.label} ${works.length} ครั้ง ใน ${organizations.length} หน่วยงาน จัดได้ทั้ง Online และ In-house`}
      />
      <main className="container-page space-y-12 py-12">
        <p className="max-w-3xl text-lg leading-relaxed text-slate-700">{audience.intro}</p>

        <div className="grid gap-6 md:grid-cols-2">
          <section className="card p-6">
            <h2 className="text-lg font-semibold text-slate-900">โจทย์ที่ช่วยได้</h2>
            <ul className="mt-4 space-y-2.5 text-slate-700">
              {audience.problems.map((p) => (
                <li key={p} className="flex gap-2"><span aria-hidden="true" className="text-brand-600">✓</span>{p}</li>
              ))}
            </ul>
          </section>
          <section className="card p-6">
            <h2 className="text-lg font-semibold text-slate-900">หัวข้อที่เหมาะ</h2>
            <ul className="mt-4 space-y-2.5">
              {topics.map((t) => (
                <li key={t!.slug}>
                  <Link href={`/topics/${t!.slug}`} className="link-arrow">{t!.title} →</Link>
                </li>
              ))}
            </ul>
          </section>
        </div>

        {organizations.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold text-slate-900">หน่วยงานในกลุ่มนี้ที่เคยเชิญ</h2>
            <ul className="mt-4 flex flex-wrap gap-2">
              {organizations.map((o) => <li key={o} className="pill">{o}</li>)}
            </ul>
          </section>
        )}

        {works.length > 0 && (
          <section>
            <h2 className="text-xl font-semibold text-slate-900">ตัวอย่างงานล่าสุด</h2>
            <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
              {works.map((w) => (
                <li key={w.id} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                  <p className="text-sm font-medium text-brand-700">{formatThaiDate(w.eventDate)}</p>
                  <div>
                    <p className="font-medium text-slate-900">{w.title}</p>
                    <p className="text-sm text-slate-500">{w.organization}</p>
                  </div>
                </li>
              ))}
            </ul>
          </section>
        )}
      </main>
      <ContactBand />
      <SiteFooter />
    </div>
  )
}
