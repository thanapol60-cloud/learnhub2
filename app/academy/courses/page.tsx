import type { Metadata } from 'next'
import Link from 'next/link'
import { loadAcademyCourses } from '@/lib/academy-courses'
import { AcademyCourseCard } from '@/components/academy-course-card'
import { Breadcrumb } from '@/components/breadcrumb'
import { SUBJECTS, SUBJECT_KEYS, isSubjectKey } from '@/lib/subjects'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'คอร์สทั้งหมด — LearnHub Academy',
  description: 'คอร์สออนไลน์ภาษาอังกฤษ คณิตศาสตร์ และวิทยาศาสตร์ แยกตามระดับที่วัดได้จริง',
}

const TYPES = [
  { key: 'all', label: 'ทุกประเภท' },
  { key: 'ai', label: 'AI และเทคโนโลยี' },
  ...SUBJECT_KEYS.map((k) => ({ key: k, label: SUBJECTS[k].name })),
  { key: 'focused', label: 'คอร์สเจาะหัวข้อ' },
  { key: 'free', label: 'คอร์สฟรี' },
]

const SORTS = [
  { key: 'new', label: 'ใหม่ล่าสุด' },
  { key: 'popular', label: 'ยอดนิยม' },
  { key: 'price', label: 'ราคาต่ำ–สูง' },
]

type Search = { q?: string; type?: string; sort?: string }

function href(current: Search, patch: Search) {
  const next = { ...current, ...patch }
  const params = new URLSearchParams()
  if (next.q) params.set('q', next.q)
  if (next.type && next.type !== 'all') params.set('type', next.type)
  if (next.sort && next.sort !== 'new') params.set('sort', next.sort)
  const qs = params.toString()
  return qs ? `/academy/courses?${qs}` : '/academy/courses'
}

export default async function AcademyCoursesPage({ searchParams }: { searchParams: Search }) {
  const q = (searchParams.q ?? '').trim().slice(0, 80)
  const type = TYPES.some((t) => t.key === searchParams.type) ? searchParams.type! : 'all'
  const sort = SORTS.some((s) => s.key === searchParams.sort) ? searchParams.sort! : 'new'
  const current: Search = { q, type, sort }

  const all = await loadAcademyCourses()
  let courses = all.filter((c) => {
    if (type === 'free' && c.price !== 0) return false
    if (type === 'focused' && !c.isFocused) return false
    if ((type === 'ai' || isSubjectKey(type)) && c.subject !== type) return false
    if (q) {
      const term = q.toLowerCase()
      return `${c.title} ${c.description} ${c.minCefrLevel}`.toLowerCase().includes(term)
    }
    return true
  })
  if (sort === 'popular') courses = [...courses].sort((a, b) => b.learners - a.learners)
  if (sort === 'price') courses = [...courses].sort((a, b) => a.price - b.price)

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumb items={[{ label: 'Academy', href: '/academy' }, { label: 'คอร์สทั้งหมด' }]} />
      <div className="mt-4 flex flex-wrap items-end justify-between gap-4">
        <div>
          <h1 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">คอร์สทั้งหมด</h1>
          <p className="mt-1 text-slate-500">
            {q ? <>ผลการค้นหา “{q}” · </> : null}
            {courses.length} คอร์ส
          </p>
        </div>
        <div className="flex flex-wrap gap-1.5 text-sm">
          {SORTS.map((s) => (
            <Link
              key={s.key}
              href={href(current, { sort: s.key })}
              className={`rounded-full px-3 py-1.5 ${sort === s.key ? 'bg-slate-900 text-slate-50' : 'text-slate-600 hover:bg-slate-100'}`}
            >
              {s.label}
            </Link>
          ))}
        </div>
      </div>

      <nav className="mt-6 flex gap-2 overflow-x-auto pb-1" aria-label="ประเภทคอร์ส">
        {TYPES.map((t) => (
          <Link
            key={t.key}
            href={href(current, { type: t.key })}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium transition ${
              type === t.key
                ? 'border-brand-600 bg-brand-600 text-brand-950'
                : 'border-slate-200 bg-white text-slate-700 hover:border-brand-500'
            }`}
          >
            {t.label}
          </Link>
        ))}
        {q && (
          <Link href={href(current, { q: '' })} className="shrink-0 rounded-full px-4 py-2 text-sm text-slate-500 hover:text-slate-900">
            ล้างคำค้นหา ✕
          </Link>
        )}
      </nav>

      {courses.length === 0 ? (
        <div className="card mt-8 p-12 text-center">
          <p className="text-lg font-semibold text-slate-900">ไม่พบคอร์สที่ตรงกับเงื่อนไข</p>
          <p className="mt-1 text-slate-500">ลองเปลี่ยนประเภทหรือคำค้นหา</p>
          <Link href="/academy/courses" className="btn btn-primary mt-5">ดูคอร์สทั้งหมด</Link>
        </div>
      ) : (
        <ul className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
          {courses.map((c) => (
            <li key={c.id}>
              <AcademyCourseCard course={c} />
            </li>
          ))}
        </ul>
      )}
    </main>
  )
}
