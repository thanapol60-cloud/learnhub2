import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { PageIntro } from '@/components/breadcrumb'
import { ContactBand } from '@/components/contact-band'
import { TopicIcon } from '@/components/icons'

export const metadata: Metadata = {
  title: 'ระบบที่พัฒนา',
  description: 'ระบบที่ทีม LearnHub พัฒนาและเปิดให้ใช้งาน',
}

// ระบบจริงที่อยู่ในโปรเจกต์นี้ทั้งหมด ไม่ใช่ข้อมูลสมมติ
const SYSTEMS = [
  { icon: 'chart', name: 'ระบบวัดระดับแบบปรับความยาก', status: 'เปิดใช้งาน', body: 'แบบประเมินภาษาอังกฤษ (A1–C2) คณิตศาสตร์ (M1–M6) และวิทยาศาสตร์ (S1–S6) เลื่อนระดับเมื่อตอบถูก 80% ลดระดับเมื่อต่ำกว่า 50%', for: 'ผู้เรียนและผู้จัดอบรม', href: '/assessment' },
  { icon: 'pen', name: 'ฝึกเขียนกับ AI', status: 'เปิดใช้งาน', body: 'ประเมินระดับงานเขียน บอกจุดแข็ง และแก้ทีละประโยคพร้อมเหตุผล', for: 'ผู้เรียนที่ต้องการฝึกเขียน', href: '/writing' },
  { icon: 'media', name: 'คอร์สออนไลน์และชำระเงินพร้อมเพย์', status: 'เปิดใช้งาน', body: 'แนะนำคอร์สตามผลประเมิน ลงทะเบียนและจ่ายด้วย QR พร้อมเพย์ ผู้ดูแลตรวจสลิปและเปิดสิทธิ์ในระบบ', for: 'ผู้เรียน', href: '/courses' },
  { icon: 'spark', name: 'ผู้ช่วยตอบคำถาม', status: 'เปิดใช้งาน', body: 'ตอบจากข้อมูลในระบบก่อน แล้วค่อยใช้ AI เมื่อจำเป็น บอกทุกครั้งว่าคำตอบมาจากข้อมูลจริงหรือจาก AI', for: 'ผู้เยี่ยมชมและผู้เรียน', href: '/faq' },
]

export default function SystemsPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <PageIntro
        crumbs={[{ label: 'ระบบที่พัฒนา' }]}
        title="ระบบที่เราพัฒนา"
        description="ระบบเหล่านี้เปิดให้ใช้งานบน LearnHub Academy และเป็นที่มาของหลักสูตรด้านการวัดระดับและ AI ของทีม"
      />
      <main className="container-page py-12">
        <ul className="grid gap-6 md:grid-cols-2">
          {SYSTEMS.map((s) => (
            <li key={s.name} className="card flex flex-col p-6">
              <div className="flex items-start justify-between gap-3">
                <span className="icon-tile"><TopicIcon name={s.icon} className="h-6 w-6" /></span>
                <span className="rounded-full bg-emerald-50 px-3 py-1 text-xs font-medium text-emerald-700">{s.status}</span>
              </div>
              <h2 className="mt-4 text-lg font-semibold text-slate-900">{s.name}</h2>
              <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{s.body}</p>
              <p className="mt-4 text-xs text-slate-500">{s.for}</p>
              <Link href={s.href} className="btn btn-secondary mt-4 self-start">เปิดระบบ →</Link>
            </li>
          ))}
        </ul>
      </main>
      <ContactBand />
      <SiteFooter />
    </div>
  )
}
