'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { SUBJECTS, SUBJECT_KEYS, SubjectKey } from '@/lib/subjects'
import { formatTHB } from '@/lib/enrollment-status'
import { SITE_PROFILE, hasContact } from '@/lib/site-profile'
import { CefrBadge, Spinner } from '@/components/ui'
import {
  IconArrowRight,
  IconBook,
  IconChart,
  IconCheck,
  IconClock,
  IconLayers,
  IconSparkle,
  IconTarget,
  IconUsers,
  IconVideo,
} from '@/components/icons'

interface Course {
  id: string
  subject?: string
  title: string
  description: string
  minCefrLevel: string
  duration: number
  price: number
  isFocused?: boolean
  learningOutcomes?: string[] | null
}

// ตัวเลขทั้งหมดเป็นคุณสมบัติของระบบจริง ไม่ใช่ผลงานหรือยอดผู้ติดตาม
const STATS = [
  { icon: IconLayers, value: '3', label: 'วิชาที่เปิดสอนและวัดระดับ' },
  { icon: IconChart, value: '6', label: 'ระดับความสามารถต่อวิชา' },
  { icon: IconTarget, value: '25', label: 'ข้อต่อการประเมินหนึ่งรอบ' },
  { icon: IconSparkle, value: '8', label: 'ผู้ช่วย AI ในระบบ' },
]

const SERVICES = [
  {
    icon: IconUsers,
    title: 'อบรมในสถานที่ (In-house)',
    body: 'จัดอบรมที่หน่วยงานหรือโรงเรียน เริ่มจากวัดระดับผู้เรียน แล้วฝึกในหัวข้อที่กลุ่มต้องการจริง',
  },
  {
    icon: IconVideo,
    title: 'อบรมสดออนไลน์',
    body: 'เรียนสดสำหรับผู้เรียนหลายพื้นที่ ใช้แบบประเมินและบทเรียนวิดีโอบนระบบเดียวกัน',
  },
  {
    icon: IconBook,
    title: 'ออกแบบหลักสูตรเฉพาะกลุ่ม',
    body: 'ปรับวิชา ระดับ ระยะเวลา และตัวอย่างให้เข้ากับผู้เรียน โดยอ้างอิงผลประเมินของกลุ่ม',
  },
]

const TOPICS = [
  {
    title: 'ภาษาอังกฤษตามกรอบ CEFR',
    body: 'ไวยากรณ์ คำศัพท์ และการอ่าน ตั้งแต่ระดับ A1 ถึง C2',
  },
  {
    title: 'คณิตศาสตร์ 6 ระดับ',
    body: 'แก้โจทย์และตีความข้อมูล อิงโครง PISA Mathematics Literacy',
  },
  {
    title: 'วิทยาศาสตร์ 6 ระดับ',
    body: 'อธิบายปรากฏการณ์และใช้หลักฐาน อิงโครง PISA Science Literacy',
  },
  {
    title: 'ฝึกเขียนพร้อมผลป้อนกลับ',
    body: 'AI ประเมินระดับงานเขียนและแก้ทีละประโยคพร้อมเหตุผล',
  },
]

const PROCESS = [
  { step: '01', title: 'แจ้งความต้องการ', body: 'หน่วยงาน วันที่ หัวข้อ จำนวนผู้เรียน และรูปแบบการอบรม' },
  { step: '02', title: 'วัดระดับก่อนเรียน', body: 'ผู้เรียนทำแบบประเมินที่ปรับความยากตามคำตอบ' },
  { step: '03', title: 'อบรมตรงจุด', body: 'เลือกเนื้อหาจากหัวข้อที่กลุ่มตอบผิดบ่อยที่สุด' },
  { step: '04', title: 'ติดตามผล', body: 'ดูพัฒนาการรายคนและภาพรวมของกลุ่มบนแดชบอร์ด' },
]

export default function Home() {
  // เก็บเป็นชื่อวิชาที่กำลังโหลด เพื่อให้ปุ่มของวิชาอื่นยังกดได้ระหว่างรอ
  const [startingSubject, setStartingSubject] = useState<SubjectKey | null>(null)
  const [courses, setCourses] = useState<Course[]>([])
  const [loadingCourses, setLoadingCourses] = useState(true)

  useEffect(() => {
    const load = async () => {
      try {
        const response = await fetch('/api/courses')
        if (response.ok) {
          const data = await response.json()
          // หลักสูตรหลักประจำระดับขึ้นก่อนคอร์สเจาะหัวข้อ
          const sorted = [...(data.courses as Course[])].sort(
            (a, b) => Number(a.isFocused) - Number(b.isFocused)
          )
          setCourses(sorted.slice(0, 3))
        }
      } catch (error) {
        console.error('Failed to fetch courses:', error)
      } finally {
        setLoadingCourses(false)
      }
    }
    load()
  }, [])

  const handleStartAssessment = async (subject: SubjectKey) => {
    setStartingSubject(subject)
    try {
      const response = await fetch('/api/assessment', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ subject }),
      })
      if (response.ok) {
        window.location.href = `/assessment?subject=${subject}`
      }
    } catch (error) {
      console.error('Failed to start assessment:', error)
    } finally {
      setStartingSubject(null)
    }
  }

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />

      {/* Hero */}
      <section className="relative overflow-hidden border-b border-slate-200">
        <div className="hero-grid absolute inset-0" aria-hidden="true" />
        <div className="container-page relative flex flex-col items-center py-16 text-center lg:py-20">
          {SITE_PROFILE.photo ? (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={SITE_PROFILE.photo}
              alt={SITE_PROFILE.name}
              className="h-40 w-40 rounded-full border-4 border-brand-200 object-cover shadow-raised"
            />
          ) : (
            <span className="inline-flex h-32 w-32 items-center justify-center rounded-full border-4 border-brand-200 bg-brand-100 text-brand-600 shadow-raised">
              <IconUsers className="h-14 w-14" />
            </span>
          )}

          <p className="mt-8 inline-flex items-center gap-2 rounded-full border border-slate-200 bg-white px-4 py-2 text-xs font-medium text-slate-700">
            <span className="h-2 w-2 rounded-full bg-success" aria-hidden="true" />
            เปิดรับงานอบรม · Online และ In-house
          </p>
          <h1 className="mt-6 text-3xl font-bold leading-snug sm:text-5xl">
            หลักสูตรอบรม
            <span className="block">
              ที่เริ่มจาก<span className="text-brand-600">การวัดระดับจริง</span>
            </span>
          </h1>
          <p className="mt-4 max-w-2xl text-lg font-medium text-brand-700">
            รู้พื้นฐานผู้เรียนก่อนสอน เลือกเนื้อหาตรงจุด และติดตามผลได้
          </p>
          <p className="mt-4 max-w-2xl text-sm leading-relaxed text-slate-600">
            <strong className="font-semibold text-slate-800">{SITE_PROFILE.name}</strong>
            {' · '}
            {SITE_PROFILE.role}
          </p>

          <div className="mt-8 flex flex-col gap-3 sm:flex-row">
            <a href="#contact" className="btn btn-lg btn-primary">
              เชิญเป็นวิทยากร
              <IconArrowRight className="h-4 w-4" />
            </a>
            <a href="#assessment" className="btn btn-lg btn-secondary">
              ลองวัดระดับฟรี
            </a>
          </div>
        </div>
      </section>

      {/* Stats */}
      <section className="border-b border-slate-200 bg-white">
        <dl className="container-page grid grid-cols-2 gap-px lg:grid-cols-4">
          {STATS.map(({ icon: Icon, value, label }) => (
            <div key={label} className="flex flex-col items-center px-3 py-8 text-center">
              <Icon className="h-6 w-6 text-brand-600" />
              <dt className="mt-3 text-4xl font-bold tabular-nums text-brand-600">{value}</dt>
              <dd className="mt-1 text-sm text-slate-700">{label}</dd>
            </div>
          ))}
        </dl>
      </section>

      {/* Services */}
      <section id="services" className="scroll-mt-20 py-16 lg:py-20">
        <div className="container-page">
          <p className="eyebrow text-brand-600">บริการของเรา</p>
          <h2 className="mt-3 text-3xl font-semibold">เลือกรูปแบบการอบรมที่เหมาะกับคุณ</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SERVICES.map(({ icon: Icon, title, body }) => (
              <div key={title} className="card card-hover flex flex-col p-7">
                <span className="inline-flex h-12 w-12 items-center justify-center rounded-lg bg-brand-100 text-brand-600">
                  <Icon className="h-6 w-6" />
                </span>
                <h3 className="mt-5 text-lg font-semibold">{title}</h3>
                <p className="mt-2 flex-1 text-sm leading-relaxed text-slate-600">{body}</p>
                <a href="#contact" className="mt-5 text-sm font-semibold text-brand-700 hover:underline">
                  สอบถามรายละเอียด →
                </a>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Courses */}
      <section className="border-y border-slate-200 bg-white py-16 lg:py-20">
        <div className="container-page">
          <div className="flex flex-col gap-4 sm:flex-row sm:items-end sm:justify-between">
            <div>
              <p className="eyebrow text-brand-600">หลักสูตรแนะนำ</p>
              <h2 className="mt-3 text-3xl font-semibold">เริ่มจากหลักสูตรเหล่านี้</h2>
            </div>
            <Link href="/courses" className="text-sm font-semibold text-brand-700 hover:underline">
              ดูหลักสูตรทั้งหมด →
            </Link>
          </div>

          {loadingCourses ? (
            <div className="mt-10 flex justify-center">
              <Spinner className="h-8 w-8" />
            </div>
          ) : courses.length === 0 ? (
            <p className="mt-10 text-sm text-slate-500">
              ยังแสดงรายการหลักสูตรไม่ได้ ลองดูที่หน้าหลักสูตรทั้งหมด
            </p>
          ) : (
            <div className="mt-10 grid gap-5 md:grid-cols-3">
              {courses.map((course) => (
                <article key={course.id} className="card card-hover flex flex-col bg-slate-50 p-6">
                  <div className="flex items-center justify-between gap-3">
                    <CefrBadge level={course.minCefrLevel} suffix="+" />
                    <span className="text-sm font-semibold text-brand-700">
                      {course.price > 0 ? formatTHB(course.price) : 'ฟรี'}
                    </span>
                  </div>
                  <h3 className="mt-4 text-lg font-semibold">{course.title}</h3>
                  <p className="mt-2 line-clamp-3 text-sm leading-relaxed text-slate-600">
                    {course.description}
                  </p>
                  <ul className="mt-4 flex-1 space-y-1.5">
                    {(course.learningOutcomes ?? []).slice(0, 3).map((outcome) => (
                      <li key={outcome} className="flex gap-2 text-sm text-slate-700">
                        <IconCheck className="mt-0.5 h-4 w-4 shrink-0 text-brand-600" />
                        {outcome}
                      </li>
                    ))}
                  </ul>
                  <p className="mt-4 flex items-center gap-1.5 text-xs text-slate-500">
                    <IconClock className="h-4 w-4" />
                    {course.duration} ชั่วโมง
                  </p>
                  <Link href={`/courses/${course.id}`} className="btn btn-secondary mt-4 w-full">
                    ดูรายละเอียดหัวข้อ
                  </Link>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>

      {/* Topics */}
      <section className="py-16 lg:py-20">
        <div className="container-page">
          <p className="eyebrow text-brand-600">หัวข้ออบรม</p>
          <h2 className="mt-3 text-3xl font-semibold">ปรับตามโจทย์ของผู้เรียน</h2>
          <div className="mt-10 grid gap-5 sm:grid-cols-2">
            {TOPICS.map((topic) => (
              <div key={topic.title} className="card p-6">
                <h3 className="text-base font-semibold">{topic.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{topic.body}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Assessment */}
      <section id="assessment" className="scroll-mt-20 border-y border-slate-200 bg-white py-16 lg:py-20">
        <div className="container-page">
          <p className="eyebrow text-brand-600">แบบประเมินออนไลน์</p>
          <h2 className="mt-3 text-3xl font-semibold">วัดระดับของคุณก่อนเรียน</h2>
          <div className="mt-10 grid gap-5 md:grid-cols-3">
            {SUBJECT_KEYS.map((key) => {
              const subject = SUBJECTS[key]
              const first = subject.levels[0]
              const last = subject.levels[subject.levels.length - 1]
              return (
                <div key={key} className="card flex flex-col bg-slate-50 p-6">
                  <h3 className="text-lg font-semibold">{subject.name}</h3>
                  <p className="mt-2 flex-1 text-xs leading-relaxed text-slate-500">{subject.framework}</p>
                  <button
                    onClick={() => handleStartAssessment(key)}
                    disabled={startingSubject !== null}
                    className="btn btn-primary mt-5 w-full"
                  >
                    {startingSubject === key ? (
                      <>
                        <Spinner className="h-4 w-4" />
                        กำลังเตรียมข้อสอบ...
                      </>
                    ) : (
                      <>
                        เริ่มประเมิน ({first}–{last})
                        <IconArrowRight className="h-4 w-4" />
                      </>
                    )}
                  </button>
                </div>
              )
            })}
          </div>
        </div>
      </section>

      {/* About */}
      <section id="about" className="scroll-mt-20 py-16 lg:py-20">
        <div className="container-page">
          <p className="eyebrow text-brand-600">ทีมวิทยากร</p>
          <h2 className="mt-3 text-3xl font-semibold">{SITE_PROFILE.name}</h2>
          <p className="mt-4 max-w-3xl text-sm leading-loose text-slate-600">{SITE_PROFILE.bio}</p>

          <ol className="mt-10 grid gap-5 sm:grid-cols-2 lg:grid-cols-4">
            {PROCESS.map((item) => (
              <li key={item.step} className="card p-6">
                <span className="text-2xl font-bold tabular-nums text-brand-600">{item.step}</span>
                <h3 className="mt-3 text-base font-semibold">{item.title}</h3>
                <p className="mt-2 text-sm leading-relaxed text-slate-600">{item.body}</p>
              </li>
            ))}
          </ol>
        </div>
      </section>

      {/* Contact */}
      <section id="contact" className="scroll-mt-20 border-t border-slate-200 bg-brand-50 py-16">
        <div className="container-page flex flex-col items-center text-center">
          <h2 className="text-2xl font-semibold sm:text-3xl">ให้เราช่วยวางแผนการอบรม</h2>
          <p className="mt-3 max-w-xl text-sm leading-relaxed text-slate-700">
            แจ้งชื่อหน่วยงาน วันที่ หัวข้อ จำนวนผู้เรียน และรูปแบบ Online หรือ In-house
          </p>
          {hasContact ? (
            <div className="mt-8 flex flex-col gap-3 sm:flex-row">
              {SITE_PROFILE.phone && (
                <a href={`tel:${SITE_PROFILE.phone.replace(/[^0-9+]/g, '')}`} className="btn btn-lg btn-primary">
                  โทร {SITE_PROFILE.phone}
                </a>
              )}
              {SITE_PROFILE.lineUrl && (
                <a href={SITE_PROFILE.lineUrl} target="_blank" rel="noreferrer" className="btn btn-lg btn-secondary">
                  เพิ่มเพื่อน LINE
                </a>
              )}
              {SITE_PROFILE.email && (
                <a href={`mailto:${SITE_PROFILE.email}`} className="btn btn-lg btn-secondary">
                  ส่งอีเมล
                </a>
              )}
            </div>
          ) : (
            <p className="mt-6 text-sm text-slate-500">ช่องทางติดต่อกำลังจะเปิดให้บริการ</p>
          )}
        </div>
      </section>

      <SiteFooter />

      {/* แถบติดต่อด้านล่างบนมือถือ — เว้นที่ด้านขวาให้ปุ่มผู้ช่วยตอบคำถาม */}
      {SITE_PROFILE.phone && (
        <div className="fixed inset-x-0 bottom-0 z-30 flex gap-3 border-t border-slate-200 bg-white py-3 pl-4 pr-24 md:hidden">
          <a href={`tel:${SITE_PROFILE.phone.replace(/[^0-9+]/g, '')}`} className="btn btn-primary flex-1">
            โทร
          </a>
          <a href="#contact" className="btn btn-secondary flex-1">
            เชิญวิทยากร
          </a>
        </div>
      )}
    </div>
  )
}
