import type { Metadata } from 'next'

export const metadata: Metadata = { title: 'ข้อกำหนดการใช้งาน — LearnHub Academy' }

const TERMS = [
  ['การสมัครเรียน', 'คำสั่งซื้อมีผลเมื่อผู้ดูแลตรวจสอบการชำระเงินผ่าน PromptPay แล้ว สิทธิ์เรียนผูกกับบัญชีผู้ซื้อและโอนให้ผู้อื่นไม่ได้'],
  ['การชำระเงิน', 'แต่ละคอร์สมีเลขอ้างอิงของตัวเอง โปรดโอนตามยอดที่ระบุใน QR และแจ้งโอนในหน้าคำสั่งซื้อ'],
  ['การยกเลิก', 'คำสั่งซื้อที่ยังไม่ชำระเงินยกเลิกได้ที่หน้าคำสั่งซื้อ หลังเปิดสิทธิ์เรียนแล้วติดต่อทีมงานเพื่อพิจารณาเป็นรายกรณี'],
  ['เนื้อหาและลิขสิทธิ์', 'วิดีโอ เอกสาร และสินค้าดิจิทัลใช้เพื่อการเรียนของผู้ซื้อเท่านั้น ห้ามเผยแพร่ต่อหรือจำหน่ายซ้ำ'],
  ['ข้อมูลส่วนบุคคล', 'เราเก็บเฉพาะข้อมูลที่จำเป็นต่อการเรียนและการชำระเงิน ตามพระราชบัญญัติคุ้มครองข้อมูลส่วนบุคคล'],
]

export default function TermsPage() {
  return (
    <main className="mx-auto max-w-3xl px-4 py-12 sm:px-6">
      <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">ข้อกำหนดการใช้งาน</h1>
      <p className="mt-2 text-slate-500">ข้อกำหนดตัวอย่างสำหรับงานนำเสนอ</p>
      <ol className="mt-8 space-y-6">
        {TERMS.map(([title, body], i) => (
          <li key={title}>
            <h2 className="font-semibold text-slate-900">{i + 1}. {title}</h2>
            <p className="mt-1 leading-relaxed text-slate-600">{body}</p>
          </li>
        ))}
      </ol>
    </main>
  )
}
