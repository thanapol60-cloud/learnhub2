import Link from 'next/link'
import { BrandMark } from './brand-mark'

const COLUMNS = [
  { title: 'เรียนรู้', links: [['/academy/courses', 'คอร์สทั้งหมด'], ['/academy/store', 'Digital Shop'], ['/academy/schedule', 'ตารางเรียนสด'], ['/assessment', 'วัดระดับฟรี']] },
  { title: 'บัญชี', links: [['/login', 'เข้าสู่ระบบ'], ['/academy/library', 'คลังของฉัน'], ['/academy/orders', 'คำสั่งซื้อของฉัน'], ['/contact', 'สมัครเป็นผู้สอน']] },
  { title: 'ช่วยเหลือ', links: [['/faq', 'คำถามพบบ่อย'], ['/contact', 'ติดต่อเรา'], ['/', 'เกี่ยวกับทีมวิทยากร']] },
]

// footer เฉพาะ Academy — สั้นกว่าเว็บหลักเหมือนต้นแบบ
export function AcademyFooter() {
  return (
    <footer className="border-t border-slate-200 bg-alt pb-16 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-12 sm:px-6 md:grid-cols-[1.5fr_1fr_1fr_1fr]">
        <div>
          <Link href="/academy" className="flex items-center gap-2.5">
            <BrandMark className="h-9 w-9 rounded-xl !bg-brand-600 !text-brand-950" />
            <span className="text-lg font-bold text-slate-900">LearnHub <span className="text-brand-700">Academy</span></span>
          </Link>
          <p className="mt-3 max-w-xs text-sm text-slate-500">เรียนรู้จากผู้สอนตัวจริง พัฒนาทักษะ AI ที่ใช้ได้จริงในงาน</p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h2 className="text-sm font-semibold text-slate-900">{col.title}</h2>
            <ul className="mt-3 space-y-2 text-sm text-slate-600">
              {col.links.map(([href, label]) => (
                <li key={label}><Link href={href} className="hover:text-brand-700">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-200">
        <p className="mx-auto max-w-6xl px-4 py-5 text-xs text-slate-500 sm:px-6">© {new Date().getFullYear()} LearnHub Academy สงวนลิขสิทธิ์ · ข้อมูลรอบอบรมและสินค้าดิจิทัลเป็นข้อมูลตัวอย่าง</p>
      </div>
    </footer>
  )
}
