import Link from 'next/link'
import type { TrainingProgram } from '@/lib/training-programs'

// การ์ดหลักสูตรอบรม: ป้าย, ชื่อ, คำอธิบาย, ผู้เรียนจะได้, ตารางข้อมูล และปุ่มสองปุ่ม
export function TrainingCard({ program }: { program: TrainingProgram }) {
  const meta: [string, string][] = [
    ['เหมาะกับ', program.audience],
    ['ระยะเวลา', program.duration],
    ['รูปแบบ', program.format],
    ['ราคา', program.price],
  ]
  return (
    <article className="card card-hover flex h-full flex-col p-6">
      <span className="self-start rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-800">
        {program.badge}
      </span>
      <h3 className="mt-4 text-xl font-semibold leading-snug text-slate-900">{program.title}</h3>
      <p className="mt-2 text-sm leading-relaxed text-slate-600">{program.summary}</p>

      <p className="mt-5 text-xs font-semibold uppercase tracking-wide text-slate-500">ผู้เรียนจะได้</p>
      <ul className="mt-2 space-y-1.5 text-sm text-slate-700">
        {program.outcomes.map((o) => (
          <li key={o} className="flex gap-2">
            <span aria-hidden="true" className="text-brand-600">✓</span>
            {o}
          </li>
        ))}
      </ul>

      <dl className="mt-5 grid grid-cols-2 gap-x-4 gap-y-3 border-t border-slate-200 pt-4 text-sm">
        {meta.map(([label, value]) => (
          <div key={label}>
            <dt className="text-xs text-slate-500">{label}</dt>
            <dd className="mt-0.5 font-medium text-slate-800">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-auto flex flex-col gap-2 pt-6">
        <Link href={`/contact?course=${encodeURIComponent(program.title)}`} className="btn btn-primary">
          ขอรายละเอียดหลักสูตร
        </Link>
        <Link href={`/training/${program.slug}`} className="btn btn-ghost text-brand-700">
          ดูรายละเอียดหัวข้อ →
        </Link>
      </div>
    </article>
  )
}
