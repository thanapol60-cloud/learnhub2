import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ContactBand } from '@/components/contact-band'
import { PageIntro } from '@/components/breadcrumb'
import { findTrainingProgram, TRAINING_PROGRAMS } from '@/lib/training-programs'

export function generateStaticParams() {
  return TRAINING_PROGRAMS.map((p) => ({ slug: p.slug }))
}

export function generateMetadata({ params }: { params: { slug: string } }): Metadata {
  const program = findTrainingProgram(params.slug)
  return program ? { title: program.title, description: program.summary } : { title: 'ไม่พบหลักสูตร' }
}

export default function TrainingDetailPage({ params }: { params: { slug: string } }) {
  const program = findTrainingProgram(params.slug)
  if (!program) notFound()

  const meta: [string, string][] = [
    ['เหมาะกับ', program.audience],
    ['ระยะเวลา', program.duration],
    ['รูปแบบ', program.format],
    ['ราคา', program.price],
  ]

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <PageIntro
        crumbs={[{ label: 'หลักสูตรแนะนำ', href: '/training' }, { label: program.title }]}
        eyebrow={program.badge}
        title={program.title}
        description={program.summary}
      />
      <main className="container-page grid gap-8 py-12 lg:grid-cols-[1.6fr_1fr]">
        <div className="space-y-8">
          <section>
            <h2 className="text-xl font-semibold text-slate-900">หัวข้อการอบรม</h2>
            <ol className="mt-4 space-y-3">
              {program.modules.map((m, i) => (
                <li key={m.title} className="card flex gap-4 p-5">
                  <span className="flex h-9 w-9 shrink-0 items-center justify-center rounded-full bg-brand-100 font-semibold text-brand-800">
                    {i + 1}
                  </span>
                  <div>
                    <p className="font-semibold text-slate-900">{m.title}</p>
                    <p className="mt-1 text-sm text-slate-600">{m.detail}</p>
                  </div>
                </li>
              ))}
            </ol>
          </section>
          <section>
            <h2 className="text-xl font-semibold text-slate-900">ผู้เรียนจะได้</h2>
            <ul className="mt-4 space-y-2 text-slate-700">
              {program.outcomes.map((o) => (
                <li key={o} className="flex gap-2">
                  <span aria-hidden="true" className="text-brand-600">✓</span>
                  {o}
                </li>
              ))}
            </ul>
          </section>
        </div>

        <aside className="card h-fit p-6 lg:sticky lg:top-24">
          <dl className="space-y-4 text-sm">
            {meta.map(([label, value]) => (
              <div key={label}>
                <dt className="text-xs text-slate-500">{label}</dt>
                <dd className="mt-0.5 font-medium text-slate-800">{value}</dd>
              </div>
            ))}
          </dl>
          <div className="mt-6 flex flex-col gap-2">
            <Link href={`/contact?course=${encodeURIComponent(program.title)}`} className="btn btn-primary">
              ขอรายละเอียดหลักสูตร
            </Link>
            <Link href="/training" className="btn btn-secondary">ดูหลักสูตรอื่น</Link>
          </div>
        </aside>
      </main>
      <ContactBand />
      <SiteFooter />
    </div>
  )
}
