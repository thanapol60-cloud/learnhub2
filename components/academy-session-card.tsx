import Link from 'next/link'
import { LiveSession, MODE_LABEL, thaiDate, todayBangkok } from '@/lib/academy-schedule'

/** การ์ดรอบเรียนสด: รูปแบบ · สถานะ · ชื่อ · รุ่น · วันเวลา (แบบแถว "ใกล้เริ่ม" ของต้นแบบ) */
export function SessionCard({ session }: { session: LiveSession }) {
  const ended = session.date < todayBangkok()
  return (
    <Link
      href={`/training/${session.program}`}
      className="group flex h-full flex-col rounded-2xl border border-slate-200 bg-white p-5 transition hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-raised"
    >
      <div className="flex flex-wrap items-center gap-1.5 text-[11px] font-semibold">
        <span className="rounded-md bg-band px-2 py-1 text-slate-700">{session.mode === 'online' ? 'ออนไลน์' : 'ในสถานที่'}</span>
        <span className={`rounded-md px-2 py-1 ${ended ? 'bg-slate-100 text-slate-500' : 'bg-emerald-50 text-emerald-700'}`}>
          {ended ? 'จบแล้ว' : 'เปิดรับสมัคร'}
        </span>
      </div>
      <h3 className="mt-3 line-clamp-2 font-semibold leading-snug text-slate-900 group-hover:text-brand-700">{session.title}</h3>
      <p className="mt-1 text-sm text-slate-500">รุ่นที่ {session.batch}</p>
      <p className="mt-auto pt-4 text-sm font-medium text-slate-700">
        {thaiDate(session.date)} · {session.time} น.
      </p>
      <p className="mt-0.5 text-xs text-slate-500">{MODE_LABEL[session.mode]} · {session.place}</p>
    </Link>
  )
}
