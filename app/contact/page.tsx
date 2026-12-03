import type { Metadata } from 'next'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageIntro } from '@/components/breadcrumb'
import { SITE_PROFILE } from '@/lib/site-profile'
import { ContactForm } from './contact-form'

export const metadata: Metadata = {
  title: 'ติดต่อเชิญวิทยากร',
  description: 'ช่องทางติดต่อทีมวิทยากร LearnHub เพื่อเชิญอบรมหรือสอบถามหลักสูตร',
}

const CHECKLIST = [
  'ชื่อหน่วยงานและผู้ประสานงาน',
  'หัวข้อหรือวิชาที่ต้องการ (อังกฤษ / คณิต / วิทย์)',
  'วันที่และจำนวนชั่วโมงที่สะดวก',
  'จำนวนและพื้นฐานของผู้เข้าอบรม',
  'รูปแบบ Online, In-house หรือ Hybrid',
  'สถานที่จัด (ถ้าเป็น In-house)',
]

export default function ContactPage({ searchParams }: { searchParams: { course?: string } }) {
  const course = typeof searchParams.course === 'string' ? searchParams.course.slice(0, 120) : ''
  const tel = SITE_PROFILE.phone.replace(/[^0-9+]/g, '')

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <PageIntro
        crumbs={[{ label: 'ติดต่อ' }]}
        eyebrow="Contact"
        title="ติดต่อเชิญวิทยากร"
        description="แจ้งรายละเอียดการอบรมที่ต้องการ ทีมงานจะติดต่อกลับภายใน 1 วันทำการ พร้อมเสนอหัวข้อและแผนการวัดระดับผู้เรียน"
      />
      <main className="container-page grid gap-8 py-10 lg:grid-cols-[1fr_1.2fr]">
        <div className="space-y-5">
          <div className="card p-6">
            <h2 className="font-semibold text-slate-900">ช่องทางติดต่อ</h2>
            <dl className="mt-4 space-y-4 text-sm">
              {SITE_PROFILE.phone && (
                <div>
                  <dt className="text-slate-500">โทรศัพท์</dt>
                  <dd><a href={`tel:${tel}`} className="text-base font-medium text-brand-700 hover:underline">{SITE_PROFILE.phone}</a></dd>
                </div>
              )}
              {SITE_PROFILE.email && (
                <div>
                  <dt className="text-slate-500">อีเมล</dt>
                  <dd><a href={`mailto:${SITE_PROFILE.email}`} className="text-base font-medium text-brand-700 hover:underline">{SITE_PROFILE.email}</a></dd>
                </div>
              )}
              {SITE_PROFILE.lineUrl && (
                <div>
                  <dt className="text-slate-500">LINE</dt>
                  <dd><a href={SITE_PROFILE.lineUrl} target="_blank" rel="noreferrer" className="text-base font-medium text-brand-700 hover:underline">เพิ่มเพื่อน LINE</a></dd>
                </div>
              )}
              <div>
                <dt className="text-slate-500">เวลาทำการ</dt>
                <dd className="text-slate-800">{SITE_PROFILE.hours}</dd>
              </div>
              <div>
                <dt className="text-slate-500">สำนักงาน</dt>
                <dd className="text-slate-800">{SITE_PROFILE.address}</dd>
              </div>
            </dl>
          </div>

          <div className="card p-6">
            <h2 className="font-semibold text-slate-900">ข้อมูลที่ควรแจ้ง</h2>
            <p className="mt-1 text-sm text-slate-600">มีครบตั้งแต่แรก ทีมงานเสนอแผนได้เร็วขึ้น</p>
            <ul className="mt-4 space-y-2 text-sm text-slate-700">
              {CHECKLIST.map((item) => (
                <li key={item} className="flex gap-2">
                  <span aria-hidden="true" className="text-brand-600">✓</span>
                  {item}
                </li>
              ))}
            </ul>
          </div>
        </div>

        <ContactForm email={SITE_PROFILE.email} course={course} />
      </main>
      <SiteFooter />
    </div>
  )
}
