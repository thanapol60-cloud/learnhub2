import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageIntro } from '@/components/breadcrumb'
import { ContactBand } from '@/components/contact-band'
import { TopicIcon } from '@/components/icons'
import { TOPICS } from '@/lib/speaking-topics'

export const metadata: Metadata = {
  title: 'หัวข้อบรรยายและอบรม',
  description: 'หัวข้อบรรยายที่ปรับเนื้อหา ระยะเวลา และตัวอย่างให้ตรงกับงานของผู้เรียนได้',
}

export default function TopicsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <PageIntro
        crumbs={[{ label: 'หัวข้อบรรยาย' }]}
        title="หัวข้อบรรยายและอบรม"
        description="ทุกหัวข้อปรับเนื้อหา ระยะเวลา และตัวอย่างให้ตรงกับงานของผู้เรียนได้ จัดได้ทั้ง Online และ In-house"
      />
      <main className="container-page py-12">
        <ul className="grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {TOPICS.map((t) => (
            <li key={t.slug}>
              <Link href={`/topics/${t.slug}`} className="card card-hover flex h-full flex-col p-6">
                <span className="icon-tile"><TopicIcon name={t.icon} className="h-6 w-6" /></span>
                <h2 className="mt-4 text-lg font-semibold text-slate-900">{t.title}</h2>
                <p className="text-sm text-slate-500">{t.english}</p>
                <p className="mt-3 flex-1 text-sm leading-relaxed text-slate-600">{t.summary}</p>
                <p className="link-arrow mt-4">เคยจัด {t.sessions} ครั้ง →</p>
              </Link>
            </li>
          ))}
        </ul>
      </main>
      <ContactBand />
      <SiteFooter />
    </div>
  )
}
