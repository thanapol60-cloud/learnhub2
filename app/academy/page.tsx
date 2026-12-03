import type { Metadata } from 'next'
import Link from 'next/link'
import { prisma } from '@/lib/db'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { AcademyCourse, AcademyCourseCard, CourseCover, subjectName } from '@/components/academy-course-card'
import { TopicIcon } from '@/components/icons'
import { SUBJECT_KEYS, SUBJECTS } from '@/lib/subjects'
import { formatTHB } from '@/lib/enrollment-status'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'LearnHub Academy — เรียนตามระดับที่วัดได้จริง',
  description: 'แพลตฟอร์มคอร์สออนไลน์ของ LearnHub วัดระดับก่อน แล้วเรียนคอร์สที่ตรงกับจุดที่ยังพลาด',
}

function Row({ kicker, title, sub, href, courses }: { kicker: string; title: string; sub: string; href: string; courses: AcademyCourse[] }) {
  if (courses.length === 0) return null
  return (
    <section className="py-10">
      <div className="flex items-end justify-between gap-4">
        <div>
          <p className="text-xs font-bold uppercase tracking-[0.18em] text-brand-700">{kicker}</p>
          <h2 className="mt-1 text-2xl font-bold text-slate-900">{title}</h2>
          <p className="text-sm text-slate-500">{sub}</p>
        </div>
        <Link href={href} className="btn btn-secondary btn-sm shrink-0">ดูเพิ่มเติม</Link>
      </div>
      <ul className="-mx-5 mt-5 flex snap-x gap-5 overflow-x-auto px-5 pb-3 sm:-mx-8 sm:px-8">
        {courses.map((c) => (
          <li key={c.id} className="w-[17rem] shrink-0 snap-start">
            <AcademyCourseCard course={c} />
          </li>
        ))}
      </ul>
    </section>
  )
}

export default async function AcademyPage() {
  const rows = await prisma.course.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true, title: true, description: true, subject: true, minCefrLevel: true,
      price: true, duration: true, isFocused: true, createdAt: true,
      _count: { select: { enrollments: true } },
    },
  })
  const courses: AcademyCourse[] = rows.map(({ _count, createdAt: _c, ...c }) => ({ ...c, learners: _count.enrollments }))

  const popular = [...courses].sort((a, b) => b.learners - a.learners)
  // คอร์สเด่น: คอร์สหลักที่มีผู้เรียนมากที่สุดและมีคำอธิบายจริง (ข้ามคอร์สทดสอบที่คำอธิบายสั้น)
  const featured =
    popular.find((c) => !c.isFocused && c.price > 0 && c.description.length >= 40) ?? popular[0]

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />

      {/* คอร์สเด่นบนสุด */}
      {featured && (
        <section className="bg-gradient-to-br from-brand-50 via-slate-50 to-slate-50">
          <div className="container-page grid items-center gap-10 py-12 lg:grid-cols-2 lg:py-16">
            <div>
              <p className="pill">
                <TopicIcon name="spark" className="h-4 w-4 text-brand-700" />
                LearnHub Academy · คอร์สแนะนำ
              </p>
              <h1 className="mt-5 text-4xl font-bold leading-tight tracking-tight text-slate-900 sm:text-5xl">{featured.title}</h1>
              <p className="mt-4 line-clamp-3 text-lg text-slate-600">{featured.description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="rounded-md bg-brand-50 px-2.5 py-1 text-sm font-medium text-brand-700">
                  เรียนออนไลน์ · {subjectName(featured.subject)} ระดับ {featured.minCefrLevel}
                </span>
                <span className="text-3xl font-bold text-brand-700">{featured.price > 0 ? formatTHB(featured.price) : 'ฟรี'}</span>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={`/enroll/${featured.id}`} className="btn btn-primary">สมัครเรียน →</Link>
                <Link href={`/courses/${featured.id}`} className="btn btn-secondary">ดูรายละเอียด</Link>
              </div>
            </div>
            <CourseCover course={featured} large />
          </div>
        </section>
      )}

      <main className="container-page divide-y divide-slate-200 pb-10">
        {/* ทางลัดของแพลตฟอร์ม */}
        <section className="grid gap-4 py-10 sm:grid-cols-2 lg:grid-cols-4">
          {[
            { icon: 'chart', title: 'วัดระดับฟรี', body: '3 วิชา ปรับความยากตามคำตอบ', href: '/assessment' },
            { icon: 'media', title: 'คอร์สทั้งหมด', body: `${courses.length} คอร์สใน 3 วิชา`, href: '/courses' },
            { icon: 'pen', title: 'ฝึกเขียนกับ AI', body: 'ประเมินระดับและแก้รายประโยค', href: '/writing' },
            { icon: 'award', title: 'คอร์สของฉัน', body: 'ความก้าวหน้าและสถานะการชำระเงิน', href: '/dashboard' },
          ].map((f) => (
            <Link key={f.title} href={f.href} className="card card-hover flex items-center gap-4 p-5">
              <span className="icon-tile"><TopicIcon name={f.icon} className="h-6 w-6" /></span>
              <span>
                <span className="block font-semibold text-slate-900">{f.title}</span>
                <span className="block text-sm text-slate-500">{f.body}</span>
              </span>
            </Link>
          ))}
        </section>

        <Row kicker="New" title="คอร์สใหม่" sub="คอร์สที่เพิ่มเข้ามาล่าสุด" href="/courses" courses={courses.slice(0, 8)} />
        <Row kicker="Popular" title="คอร์สยอดนิยม" sub="ผู้เรียนลงทะเบียนมากที่สุด" href="/courses" courses={popular.slice(0, 8)} />
        <Row kicker="Free" title="คอร์สฟรี" sub="เริ่มเรียนได้ทันทีโดยไม่ต้องชำระเงิน" href="/courses" courses={courses.filter((c) => c.price === 0).slice(0, 8)} />
        {SUBJECT_KEYS.map((key) => (
          <Row
            key={key}
            kicker={SUBJECTS[key].shortName}
            title={`คอร์ส${SUBJECTS[key].name}`}
            sub={`ระดับ ${SUBJECTS[key].levels[0]}–${SUBJECTS[key].levels[SUBJECTS[key].levels.length - 1]} ตามเกณฑ์ ${SUBJECTS[key].framework.split(' ')[0]}`}
            href="/courses"
            courses={courses.filter((c) => c.subject === key && !c.isFocused).slice(0, 8)}
          />
        ))}
        <Row kicker="Focused" title="คอร์สเจาะหัวข้อ" sub="คอร์สสั้นสำหรับหัวข้อที่ยังตอบผิดบ่อย" href="/courses" courses={courses.filter((c) => c.isFocused).slice(0, 8)} />
      </main>
      <SiteFooter />
    </div>
  )
}
