import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ContactBand } from '@/components/contact-band'
import { PageIntro } from '@/components/breadcrumb'
import { TrainingCard } from '@/components/training-card'
import { TRAINING_PROGRAMS } from '@/lib/training-programs'

export const metadata: Metadata = {
  title: 'หลักสูตรอบรมแนะนำ',
  description: 'หลักสูตรอบรมสำหรับหน่วยงาน จัดได้ทั้ง Online และ In-house ปรับเนื้อหาและระยะเวลาตามโจทย์',
}

export default function TrainingPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <PageIntro
        crumbs={[{ label: 'หลักสูตรแนะนำ' }]}
        eyebrow="Training"
        title="หลักสูตรแนะนำ"
        description="เลือกหลักสูตรที่ตรงกับหน่วยงานของคุณ จัดได้ทั้ง Online และ In-house ปรับเนื้อหาและระยะเวลาตามโจทย์ได้"
      />
      <main className="container-page py-12">
        <h2 className="text-2xl font-semibold text-slate-900">เลือกตามเป้าหมายของหน่วยงาน</h2>
        <ul className="mt-6 grid gap-6 md:grid-cols-2 xl:grid-cols-3">
          {TRAINING_PROGRAMS.map((program) => (
            <li key={program.slug}>
              <TrainingCard program={program} />
            </li>
          ))}
        </ul>

        <p className="mt-10 text-center text-sm text-slate-600">
          ไม่เจอหลักสูตรที่ตรงใจ แจ้งโจทย์ของหน่วยงานเพื่อออกแบบหลักสูตรเฉพาะได้
        </p>

      </main>
      <ContactBand />
      <SiteFooter />
    </div>
  )
}
