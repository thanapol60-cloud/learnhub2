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

export function CourseCover({ course, large = false }: { course: AcademyCourse; large?: boolean }) {
  const c = COVER[course.subject] ?? COVER.english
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
    <Link href={`/academy/courses/${course.id}`} className="card card-hover group flex h-full flex-col overflow-hidden">
      <div className="relative">
        <CourseCover course={course} />
        <FavoriteButton courseId={course.id} className="absolute right-3 top-3" />
      </div>
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-2 text-xs">
          <span className="font-medium text-slate-500">{course.isFocused ? 'คอร์สเจาะหัวข้อ' : 'คอร์ส'}</span>
          {course.price === 0 && <span className="rounded bg-emerald-500 px-1.5 py-0.5 font-bold text-white">ฟรี</span>}
        </div>
        <h3 className="mt-1 line-clamp-2 font-semibold leading-snug text-slate-900 group-hover:text-brand-700">{course.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-500">{course.description}</p>
        <p className="mt-3 text-xs text-slate-500">
          เรียนออนไลน์ · {subjectName(course.subject)}
          {course.lessons ? ` · ${course.lessons} บทเรียน` : course.duration > 0 ? ` · ${course.duration} ชม.` : ''}
        </p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="inline-flex items-center gap-1 text-xs text-slate-500" title="ผู้ลงทะเบียน">
            <TopicIcon name="people" className="h-3.5 w-3.5" />
            {course.learners.toLocaleString('th-TH')}
          </span>
          <span className="font-bold text-brand-700">
            {course.price > 0 ? <><span className="mr-1 text-xs font-medium text-slate-500">เริ่ม</span>{formatTHB(course.price)}</> : 'ฟรี'}
          </span>
        </div>
        <span className="btn btn-secondary btn-sm mt-3 w-full">ดูรายละเอียด</span>
      </div>
    </Link>
  )
}
