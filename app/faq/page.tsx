import type { Metadata } from 'next'
import Link from 'next/link'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ContactBand } from '@/components/contact-band'
import { PageIntro } from '@/components/breadcrumb'

export const metadata: Metadata = {
  title: 'คำถามที่พบบ่อย',
  description: 'คำตอบเรื่องแบบประเมิน หลักสูตร การชำระเงิน และการเชิญวิทยากร',
}

const GROUPS: { title: string; items: [string, string][] }[] = [
  {
    title: 'แบบประเมินระดับ',
    items: [
      ['แบบประเมินมีกี่วิชา', 'มี 3 วิชา คือ ภาษาอังกฤษ (ระดับ A1–C2 ตาม CEFR) คณิตศาสตร์ (M1–M6) และวิทยาศาสตร์ (S1–S6) แต่ละวิชามี 6 ระดับ'],
      ['ความยากเปลี่ยนอย่างไร', 'ระบบเริ่มที่ระดับต้น ถ้าตอบถูกตั้งแต่ 80% ขึ้นไปจะเลื่อนระดับ ถ้าต่ำกว่า 50% จะลดระดับ และไม่ข้ามระดับ ต้องผ่านระดับปัจจุบันก่อน'],
      ['ใช้เวลานานเท่าไร', 'ประมาณ 10–15 นาทีต่อวิชา ขึ้นกับว่าระบบต้องถามกี่ข้อจึงมั่นใจในระดับของคุณ'],
      ['ทำซ้ำได้ไหม', 'ได้ไม่จำกัด ผลล่าสุดจะใช้เป็นระดับปัจจุบัน และดูประวัติได้ที่หน้าความก้าวหน้า'],
    ],
  },
  {
    title: 'หลักสูตรและการชำระเงิน',
    items: [
      ['เลือกหลักสูตรอย่างไร', 'หลังทำแบบประเมิน ระบบจะแนะนำหลักสูตรที่ตรงกับระดับและหัวข้อที่คุณยังพลาด ดูทั้งหมดได้ที่หน้าหลักสูตร'],
      ['จ่ายเงินช่องทางไหน', 'สแกน QR พร้อมเพย์ที่ระบบสร้างให้ตามราคาหลักสูตร แล้วกดแจ้งโอน ผู้ดูแลตรวจและเปิดสิทธิ์ให้'],
      ['หลักสูตรฟรีต้องทำอะไรบ้าง', 'กดลงทะเบียนแล้วเข้าเรียนได้ทันที ไม่ต้องแจ้งโอน'],
      ['ยกเลิกได้ไหม', 'ยกเลิกได้เองระหว่างที่ยังไม่ได้ชำระเงิน หลังชำระแล้วติดต่อทีมงาน'],
    ],
  },
  {
    title: 'การเชิญวิทยากร',
    items: [
      ['รับอบรมแบบไหนบ้าง', 'Online, In-house ที่หน่วยงานของคุณ และ Hybrid ตั้งแต่ครึ่งวันถึงหลายวัน'],
      ['ต้องให้ผู้เรียนทำแบบประเมินก่อนไหม', 'แนะนำให้ทำ เพื่อให้วิทยากรเลือกเนื้อหาตรงกับพื้นฐานของกลุ่ม และวัดผลซ้ำหลังจบได้'],
      ['รับกลุ่มขนาดเท่าไร', 'ตั้งแต่ 10 คนขึ้นไป กลุ่มใหญ่จะแบ่งห้องตามระดับที่วัดได้'],
      ['ติดต่ออย่างไร', 'กรอกแบบฟอร์มที่หน้าติดต่อ หรือโทรตามเบอร์ที่ระบุ ทีมงานตอบกลับภายใน 1 วันทำการ'],
    ],
  },
]

export default function FaqPage() {
  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />
      <PageIntro
        crumbs={[{ label: 'คำถามที่พบบ่อย' }]}
        eyebrow="FAQ"
        title="คำถามที่พบบ่อย"
        description="ไม่พบคำตอบที่ต้องการ ลองถามผู้ช่วยที่มุมขวาล่าง หรือติดต่อทีมงานโดยตรง"
      />
      <main className="container-page max-w-3xl space-y-10 py-12">
        {GROUPS.map((group) => (
          <section key={group.title}>
            <h2 className="text-xl font-semibold text-slate-900">{group.title}</h2>
            <div className="mt-4 space-y-3">
              {group.items.map(([q, a]) => (
                <details key={q} className="card group p-0 [&_summary::-webkit-details-marker]:hidden">
                  <summary className="flex cursor-pointer list-none items-center justify-between gap-4 p-5 font-medium text-slate-900">
                    {q}
                    <span aria-hidden="true" className="text-xl text-brand-600 transition-transform group-open:rotate-45">+</span>
                  </summary>
                  <p className="px-5 pb-5 text-sm leading-relaxed text-slate-600">{a}</p>
                </details>
              ))}
            </div>
          </section>
        ))}
        <div className="text-center">
          <Link href="/contact" className="btn btn-primary">ติดต่อทีมงาน</Link>
        </div>
      </main>
      <ContactBand />
      <SiteFooter />
    </div>
  )
}
