import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ContactBand } from '@/components/contact-band'
import { PageIntro } from '@/components/breadcrumb'
import { SITE_PROFILE } from '@/lib/site-profile'

export const metadata: Metadata = {
  title: 'เกี่ยวกับเรา',
  description: 'ที่มาและแนวทางการทำงานของทีมวิทยากร LearnHub',
}

// เนื้อหาตัวอย่างสำหรับงานนำเสนอ — ทีมงานและเหตุการณ์ด้านล่างเป็นข้อมูลสมมติ
const VALUES = [
  { title: 'วัดก่อนสอน', text: 'ทุกการอบรมเริ่มจากแบบประเมินระดับ ผู้จัดเห็นพื้นฐานของกลุ่มจริงก่อนเลือกเนื้อหา ไม่ต้องเดาจากตำแหน่งงานหรือชั้นปี' },
  { title: 'สอนตรงจุดที่ยังไม่แม่น', text: 'ระบบแยกคะแนนตามหัวข้อย่อย วิทยากรจึงใช้เวลากับหัวข้อที่กลุ่มพลาดมากที่สุด แทนการสอนทุกอย่างเท่ากัน' },
  { title: 'วัดซ้ำหลังจบ', text: 'ผู้เรียนทำแบบประเมินอีกครั้งหลังอบรม ผู้จัดได้ตัวเลขเทียบก่อน-หลัง ใช้รายงานผลต่อได้ทันที' },
]

const TIMELINE = [
  { year: '2566', text: 'เริ่มจากกลุ่มติวภาษาอังกฤษเล็ก ๆ ที่ใช้แบบทดสอบกระดาษวัดระดับก่อนเรียน' },
  { year: '2567', text: 'ย้ายแบบทดสอบขึ้นเว็บ ปรับความยากอัตโนมัติตามคำตอบ และเพิ่มคณิตศาสตร์กับวิทยาศาสตร์' },
  { year: '2568', text: 'เปิดรับอบรมแบบ In-house ให้โรงเรียนและองค์กร พร้อมรายงานผลรายกลุ่ม' },
  { year: '2569', text: 'เพิ่มผู้ช่วย AI อธิบายคำตอบ ตรวจงานเขียน และสรุปสถิติให้ผู้ดูแล' },
]

const TEAM = [
  { name: 'อ.ปวีณา ศรีเรียนรู้', role: 'วิทยากรภาษาอังกฤษ', note: 'สอนภาษาอังกฤษเพื่อการสื่อสารมากว่า 12 ปี' },
  { name: 'อ.ธนกร คิดเลขไว', role: 'วิทยากรคณิตศาสตร์', note: 'เน้นโจทย์ประยุกต์และการให้เหตุผล' },
  { name: 'อ.ณัฐชา ทดลองดี', role: 'วิทยากรวิทยาศาสตร์', note: 'ออกแบบกิจกรรมทดลองสำหรับห้องเรียน' },
  { name: 'คุณกิตติ ระบบดี', role: 'ผู้ดูแลระบบวัดระดับ', note: 'ดูแลคลังข้อสอบและรายงานผล' },
]

export default function AboutPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <PageIntro
        crumbs={[{ label: 'เกี่ยวกับเรา' }]}
        eyebrow="About"
        title={SITE_PROFILE.name}
        description={SITE_PROFILE.bio}
      />
      <main className="container-page space-y-14 py-12">
        {SITE_PROFILE.photo && (
          <section className="card flex flex-col items-center gap-6 p-6 sm:flex-row sm:p-8">
            {/* eslint-disable-next-line @next/next/no-img-element */}
            <img
              src={SITE_PROFILE.photo}
              alt="หัวหน้าทีมวิทยากร"
              className="h-36 w-36 shrink-0 rounded-full border-4 border-brand-200 object-cover shadow-raised"
            />
            <div className="text-center sm:text-left">
              <p className="eyebrow">หัวหน้าทีมวิทยากร</p>
              <p className="mt-2 text-xl font-semibold text-slate-900">{SITE_PROFILE.name}</p>
              <p className="mt-1 text-sm text-brand-700">{SITE_PROFILE.role}</p>
              <p className="mt-3 max-w-2xl text-sm leading-relaxed text-slate-600">
                ดูแลการออกแบบหลักสูตรและระบบวัดระดับ ประสานงานกับหน่วยงานที่เชิญอบรม
                และติดตามผลผู้เรียนหลังจบการอบรมร่วมกับทีมวิทยากรแต่ละวิชา
              </p>
            </div>
          </section>
        )}

        <section>
          <h2 className="text-2xl font-semibold text-slate-900">แนวทางของเรา</h2>
          <div className="mt-6 grid gap-5 md:grid-cols-3">
            {VALUES.map((v, i) => (
              <div key={v.title} className="card p-6">
                <span className="text-3xl font-semibold text-brand-600">0{i + 1}</span>
                <h3 className="mt-3 font-semibold text-slate-900">{v.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{v.text}</p>
              </div>
            ))}
          </div>
        </section>

        <section className="grid gap-10 lg:grid-cols-2">
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">ความเป็นมา</h2>
            <ol className="mt-6 space-y-6 border-l-2 border-brand-200 pl-6">
              {TIMELINE.map((t) => (
                <li key={t.year} className="relative">
                  <span className="absolute -left-[33px] top-1 h-4 w-4 rounded-full border-4 border-slate-50 bg-brand-600" aria-hidden="true" />
                  <p className="text-sm font-semibold text-brand-700">พ.ศ. {t.year}</p>
                  <p className="mt-1 text-sm leading-relaxed text-slate-700">{t.text}</p>
                </li>
              ))}
            </ol>
          </div>
          <div>
            <h2 className="text-2xl font-semibold text-slate-900">ทีมวิทยากร</h2>
            <ul className="mt-6 grid gap-4 sm:grid-cols-2">
              {TEAM.map((m) => (
                <li key={m.name} className="card p-5">
                  <div className="flex h-11 w-11 items-center justify-center rounded-full bg-brand-100 text-lg font-semibold text-brand-800" aria-hidden="true">
                    {m.name.replace(/^(อ\.|คุณ)/, '').charAt(0)}
                  </div>
                  <p className="mt-3 font-semibold text-slate-900">{m.name}</p>
                  <p className="text-sm text-brand-700">{m.role}</p>
                  <p className="mt-2 text-xs text-slate-500">{m.note}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="card flex flex-col items-center p-8 text-center">
          <h2 className="text-xl font-semibold text-slate-900">ดูการอบรมที่ผ่านมา หรือคุยรายละเอียดกับเรา</h2>
          <div className="mt-5 flex flex-col gap-3 sm:flex-row">
            <Link href="/portfolio" className="btn btn-secondary">ดูผลงาน</Link>
            <Link href="/contact" className="btn btn-primary">ติดต่อเชิญวิทยากร</Link>
          </div>
        </section>
      </main>
      <ContactBand />
      <SiteFooter />
    </div>
  )
}
