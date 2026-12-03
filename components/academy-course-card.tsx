import Link from 'next/link'
import { courseSubjectName } from '@/lib/course-subjects'
import { formatTHB } from '@/lib/enrollment-status'
import { TopicIcon } from './icons'
import { FavoriteButton } from './academy-buttons'

export interface AcademyCourse {
  id: string
  title: string
  description: string
  subject: string
  minCefrLevel: string
  price: number
  duration: number
  isFocused: boolean
  learners: number
  lessons?: number
}

// สีปกตามวิชา ใช้แทนรูปปกเพราะคอร์สในระบบยังไม่มีรูป
const COVER: Record<string, { from: string; to: string; icon: string }> = {
  ai: { from: '#f5843a', to: '#9a3412', icon: 'spark' },
  english: { from: '#e11d48', to: '#9f1239', icon: 'teach' },
  math: { from: '#7c6cf0', to: '#4338ca', icon: 'chart' },
  science: { from: '#14b8a6', to: '#0f766e', icon: 'research' },
}

export function subjectName(subject: string) {
  return courseSubjectName(subject)
}

export function CourseCover({ course, large = false, thumb = false }: { course: AcademyCourse; large?: boolean; thumb?: boolean }) {
  const c = COVER[course.subject] ?? COVER.english
  if (thumb) {
    // รูปย่อสี่เหลี่ยมจัตุรัสสำหรับตะกร้าและรายการสั่งซื้อ
    return (
      <div className="flex aspect-square items-center justify-center text-white" style={{ background: `linear-gradient(135deg, ${c.from}, ${c.to})` }}>
        <TopicIcon name={c.icon} className="h-10 w-10 opacity-90" />
      </div>
    )
  }
  return (
    <div
      className={`relative flex overflow-hidden ${large ? 'aspect-[16/10] rounded-2xl p-7' : 'aspect-[16/9] p-4'} flex-col justify-between text-white`}
      style={{ background: `linear-gradient(135deg, ${c.from}, ${c.to})` }}
    >
      <TopicIcon
        name={c.icon}
        className={`absolute -right-4 -top-4 opacity-20 ${large ? 'h-48 w-48' : 'h-28 w-28'}`}
      />
      <span className={`self-start rounded-full bg-white/20 px-2.5 py-0.5 font-semibold backdrop-blur ${large ? 'text-sm' : 'text-[0.7rem]'}`}>
        {subjectName(course.subject)} · {course.minCefrLevel}
      </span>
      <p className={`relative line-clamp-2 font-bold leading-snug ${large ? 'text-3xl' : 'text-base'}`}>{course.title}</p>
    </div>
  )
}

export function AcademyCourseCard({ course }: { course: AcademyCourse }) {
  return (
    <div className="group relative flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-raised">
      <Link href={`/academy/courses/${course.id}`} className="block" tabIndex={-1} aria-hidden="true">
        <CourseCover course={course} />
      </Link>
      <div className="flex items-center justify-between gap-2 px-4 pt-3">
        <div className="flex flex-wrap items-center gap-1.5">
          <span className="rounded-md bg-band px-2 py-1 text-[11px] font-semibold text-slate-700">{course.isFocused ? 'คอร์สสั้น' : 'คอร์ส'}</span>
          {course.price === 0 && <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-xs font-semibold text-white">ฟรี</span>}
        </div>
        <FavoriteButton courseId={course.id} />
      </div>
      <Link href={`/academy/courses/${course.id}`} className="flex flex-1 flex-col px-4 pb-4 pt-2">
        <h3 className="line-clamp-2 font-semibold leading-snug text-slate-900 group-hover:text-brand-700">{course.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-500">
          {course.lessons ? `🎬 มีวิดีโอบทเรียน ${course.lessons} บท · ` : ''}{course.description}
        </p>
        <p className="mt-3 text-xs text-slate-500">
          เรียนออนไลน์ · {subjectName(course.subject)} · ระดับ {course.minCefrLevel}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="inline-flex items-center gap-1 text-xs text-slate-500" title="ผู้ลงทะเบียน">
            <TopicIcon name="people" className="h-3.5 w-3.5" />
            {course.learners.toLocaleString('th-TH')}
          </span>
          <span className="text-lg font-bold text-brand-700">
            {course.price > 0 ? formatTHB(course.price) : 'ฟรี'}
          </span>
        </div>
        <span className="btn btn-secondary btn-sm mt-3 w-full">ดูรายละเอียด</span>
      </Link>
    </div>
  )
}
