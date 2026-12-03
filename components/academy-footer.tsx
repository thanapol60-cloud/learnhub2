import Link from 'next/link'
import { BrandMark } from './brand-mark'

const COLUMNS = [
  { title: 'เรียนรู้', links: [['/academy/courses', 'คอร์สทั้งหมด'], ['/academy/store', 'Digital Shop']] },
  { title: 'บัญชี', links: [['/login', 'เข้าสู่ระบบ'], ['/academy/library', 'คลังของฉัน'], ['/contact', 'สมัครเป็นผู้สอน']] },
  { title: 'ช่วยเหลือ', links: [['/faq', 'คำถามพบบ่อย'], ['/contact', 'ติดต่อเรา'], ['/academy/terms', 'ข้อกำหนด']] },
]

// footer เฉพาะ Academy — สี่คอลัมน์ ลิขสิทธิ์อยู่กลางด้านล่าง เหมือนต้นแบบ
export function AcademyFooter() {
  return (
    <footer className="mt-16 border-t border-slate-200 bg-alt pb-16 md:pb-0">
      <div className="mx-auto grid max-w-6xl gap-10 px-4 py-14 sm:px-6 md:grid-cols-4">
        <div>
          <Link href="/academy" className="flex items-center gap-2.5">
            <BrandMark className="h-10 w-10 rounded-full !bg-brand-600 !text-brand-950" />
            <span className="whitespace-nowrap text-xl font-bold text-slate-900">LearnHub <span className="text-brand-700">Academy</span></span>
          </Link>
          <p className="mt-4 max-w-xs text-slate-600">เรียนรู้จากผู้สอนตัวจริง พัฒนาทักษะที่ใช้ได้จริง</p>
        </div>
        {COLUMNS.map((col) => (
          <div key={col.title}>
            <h2 className="font-semibold text-slate-900">{col.title}</h2>
            <ul className="mt-4 space-y-3 text-slate-600">
              {col.links.map(([href, label]) => (
                <li key={label}><Link href={href} className="hover:text-brand-700">{label}</Link></li>
              ))}
            </ul>
          </div>
        ))}
      </div>
      <div className="border-t border-slate-200">
        <p className="mx-auto max-w-6xl px-4 py-5 text-center text-sm text-slate-500 sm:px-6">© {new Date().getFullYear()} LearnHub Academy. สงวนลิขสิทธิ์.</p>
      </div>
    </footer>
  )
}
