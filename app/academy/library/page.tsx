'use client'

import Link from 'next/link'
import { useState } from 'react'
import { Breadcrumb } from '@/components/breadcrumb'
import { AcademyCourseCard } from '@/components/academy-course-card'
import { useLocalList } from '@/lib/academy-local'
import { useAcademyCourses, useMyEnrollments } from '@/lib/academy-client'
import { statusLabel, statusStyle } from '@/lib/enrollment-status'

const TABS = [
  { key: 'courses', label: 'คอร์สของฉัน' },
  { key: 'digital', label: 'สินค้าดิจิทัล' },
  { key: 'certs', label: 'เกียรติบัตร' },
  { key: 'favs', label: 'รายการโปรด' },
] as const
type Tab = (typeof TABS)[number]['key']

function Empty({ title, body, href, cta }: { title: string; body: string; href: string; cta: string }) {
  return (
    <div className="card p-12 text-center">
      <p className="text-lg font-semibold text-slate-900">{title}</p>
      <p className="mt-1 text-slate-500">{body}</p>
      <Link href={href} className="btn btn-primary mt-5">{cta}</Link>
    </div>
  )
}

export default function LibraryPage() {
  const [tab, setTab] = useState<Tab>('courses')
  const mine = useMyEnrollments()
  const courses = useAcademyCourses()
  const favs = useLocalList('academy-favs')

  const certs = mine.items.filter((e) => e.status === 'active' && e.progress >= 100)
  const favCourses = (courses ?? []).filter((c) => favs.ids.includes(c.id))
  const counts: Record<Tab, number> = { courses: mine.items.length, digital: 0, certs: certs.length, favs: favs.ids.length }

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumb items={[{ label: 'Academy', href: '/academy' }, { label: 'คลังของฉัน' }]} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">คลังของฉัน</h1>

      <div role="tablist" className="mt-6 flex gap-1 overflow-x-auto border-b border-slate-200">
        {TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`-mb-px shrink-0 border-b-2 px-4 py-3 text-sm font-semibold ${tab === t.key ? 'border-brand-600 text-brand-700' : 'border-transparent text-slate-500 hover:text-slate-900'}`}
          >
            {t.label} <span className="font-normal text-slate-400">({counts[t.key]})</span>
          </button>
        ))}
      </div>

      <div className="mt-8">
        {tab === 'courses' &&
          (mine.loading ? (
            <p className="text-slate-500">กำลังโหลด...</p>
          ) : !mine.signedIn ? (
            <Empty title="เข้าสู่ระบบเพื่อดูคอร์สของคุณ" body="คอร์สที่ลงทะเบียนจะแสดงที่นี่" href="/login" cta="เข้าสู่ระบบ" />
          ) : mine.items.length === 0 ? (
            <Empty title="ยังไม่มีคอร์ส" body="เลือกคอร์สที่ตรงกับระดับของคุณเพื่อเริ่มเรียน" href="/academy/courses" cta="เลือกเรียน" />
          ) : (
            <ul className="grid gap-4 md:grid-cols-2">
              {mine.items.map((e) => (
                <li key={e.id} className="card flex flex-col p-5">
                  <div className="flex items-start justify-between gap-3">
                    <p className="font-semibold text-slate-900">{e.course.title}</p>
                    <span className={`shrink-0 rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusStyle(e.status)}`}>{statusLabel(e.status)}</span>
                  </div>
                  <p className="mt-1 text-sm text-slate-500">ระดับ {e.course.minCefrLevel}{e.course.instructorName ? ` · ${e.course.instructorName}` : ''}</p>
                  {e.status === 'active' && (
                    <div className="mt-4">
                      <div className="h-2 overflow-hidden rounded-full bg-slate-200">
                        <div className="h-full rounded-full bg-brand-600" style={{ width: `${e.progress}%` }} />
                      </div>
                      <p className="mt-1 text-xs text-slate-500">เรียนแล้ว {e.progress}%</p>
                    </div>
                  )}
                  <div className="mt-auto pt-4">
                    {e.status === 'active' ? (
                      <Link href={`/courses/${e.courseId}`} className="btn btn-primary btn-sm">เรียนต่อ</Link>
                    ) : (
                      <Link href={`/enroll/${e.courseId}`} className="btn btn-secondary btn-sm">ดูสถานะการชำระเงิน</Link>
                    )}
                  </div>
                </li>
              ))}
            </ul>
          ))}

        {tab === 'digital' && (
          <Empty title="ยังไม่มีสินค้าดิจิทัล" body="eBook และชุด prompt ที่ได้รับจะแสดงที่นี่" href="/academy/store" cta="ไปที่ Digital Shop" />
        )}

        {tab === 'certs' &&
          (certs.length === 0 ? (
            <Empty title="ยังไม่มีเกียรติบัตร" body="เรียนครบทุกบทเรียนในคอร์สเพื่อรับเกียรติบัตร" href="/academy/courses" cta="เลือกเรียน" />
          ) : (
            <ul className="grid gap-4 md:grid-cols-2">
              {certs.map((e) => (
                <li key={e.id} className="card border-brand-600/40 p-6">
                  <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">Certificate of Completion</p>
                  <p className="mt-2 text-lg font-bold text-slate-900">{e.course.title}</p>
                  <p className="mt-1 text-sm text-slate-500">เรียนครบ 100% · ระดับ {e.course.minCefrLevel}</p>
                </li>
              ))}
            </ul>
          ))}

        {tab === 'favs' &&
          (favs.ids.length === 0 ? (
            <Empty title="ยังไม่มีรายการโปรด" body="กดรูปหัวใจบนการ์ดคอร์สเพื่อเก็บไว้ดูภายหลัง" href="/academy/courses" cta="ดูคอร์สทั้งหมด" />
          ) : courses === null ? (
            <p className="text-slate-500">กำลังโหลด...</p>
          ) : (
            <ul className="grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
              {favCourses.map((c) => (
                <li key={c.id}><AcademyCourseCard course={c} /></li>
              ))}
            </ul>
          ))}
      </div>
    </main>
  )
}
