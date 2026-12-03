import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageIntro } from '@/components/breadcrumb'
import { ContactBand } from '@/components/contact-band'
import { TrainingCard } from '@/components/training-card'
import { AUDIENCES, findTopic, TOPICS } from '@/lib/speaking-topics'
import { findTrainingProgram } from '@/lib/training-programs'

export function generateStaticParams() {
  return TOPICS.map((t) => ({ slug: t.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const topic = findTopic(params.slug)
  return topic ? { title: topic.title, description: topic.summary } : { title: 'ไม่พบหัวข้อ' }
}

export default function TopicPage({ params }: { params: { slug: string } }) {
  const topic = findTopic(params.slug)
  if (!topic) notFound()
  const program = findTrainingProgram(topic.program)
  const audiences = AUDIENCES.filter((a) => a.topics.includes(topic.slug))

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <PageIntro
        crumbs={[{ label: 'หัวข้อบรรยาย', href: '/topics' }, { label: topic.title }]}
        eyebrow={topic.english}
        title={topic.title}
        description={`${topic.summary} · เคยจัด ${topic.sessions} ครั้ง`}
      />
      <main className="container-page grid gap-10 py-12 lg:grid-cols-[1.4fr_1fr]">
        <div className="space-y-10">
          <section>
            <h2 className="text-xl font-semibold text-slate-900">ประเด็นที่ครอบคลุม</h2>
            <ul className="mt-4 grid gap-3 sm:grid-cols-2">
              {topic.points.map((p) => (
                <li key={p} className="card flex gap-3 p-4 text-slate-700">
                  <span aria-hidden="true" className="text-brand-600">✓</span>
                  {p}
                </li>
              ))}
            </ul>
          </section>
          {audiences.length > 0 && (
            <section>
              <h2 className="text-xl font-semibold text-slate-900">เหมาะกับหน่วยงาน</h2>
              <div className="mt-4 flex flex-wrap gap-2">
                {audiences.map((a) => (
                  <Link key={a.slug} href={`/for/${a.slug}`} className="pill hover:border-brand-400 hover:text-brand-700">
                    {a.label}
                  </Link>
                ))}
              </div>
            </section>
          )}
        </div>
        {program && (
          <aside>
            <p className="mb-3 text-sm font-semibold text-slate-500">หลักสูตรที่เกี่ยวข้อง</p>
            <TrainingCard program={program} />
          </aside>
        )}
      </main>
      <ContactBand />
      <SiteFooter />
    </div>
  )
}
