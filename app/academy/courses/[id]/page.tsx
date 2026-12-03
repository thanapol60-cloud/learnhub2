import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { cookies } from 'next/headers'
import { prisma } from '@/lib/db'
import { Breadcrumb } from '@/components/breadcrumb'
import { CourseCover, subjectName } from '@/components/academy-course-card'
import { AddToCartButton, Collapsible, FavoriteToggleWide, ShareButton } from '@/components/academy-buttons'
import { AcademyCourseCard } from '@/components/academy-course-card'
import { loadAcademyCourses } from '@/lib/academy-courses'
import { TopicIcon } from '@/components/icons'
import { formatTHB, statusLabel, statusStyle } from '@/lib/enrollment-status'
import { topicLabel } from '@/lib/topics'
import { CourseTabs } from './course-tabs'

export const dynamic = 'force-dynamic'

async function load(id: string) {
  return prisma.course.findUnique({
    where: { id },
    include: {
      videos: { orderBy: { createdAt: 'asc' }, select: { id: true, title: true, duration: true } },
      _count: { select: { enrollments: true } },
    },
  })
}

export async function generateMetadata({ params }: { params: { id: string } }): Promise<Metadata> {
  const course = await prisma.course.findUnique({ where: { id: params.id }, select: { title: true } })
  return { title: course ? `${course.title} — LearnHub Academy` : 'ไม่พบคอร์ส' }
}

function strings(value: unknown): string[] {
  return Array.isArray(value) ? value.filter((v): v is string => typeof v === 'string') : []
}

export default async function AcademyCourseDetail({ params }: { params: { id: string } }) {
  const course = await load(params.id)
  if (!course) notFound()

  const userId = cookies().get('userId')?.value
  const enrollment = userId
    ? await prisma.courseEnrollment.findUnique({
        where: { userId_courseId: { userId, courseId: course.id } },
        select: { status: true, progress: true },
      })
    : null

  const outcomes = strings(course.learningOutcomes)
  const topics = strings(course.topics)
  const free = course.price === 0
  const card = {
    id: course.id, title: course.title, description: course.description, subject: course.subject,
    minCefrLevel: course.minCefrLevel, price: course.price, duration: course.duration,
    isFocused: course.isFocused, learners: course._count.enrollments,
  }
  const related = (await loadAcademyCourses())
    .filter((c) => c.id !== course.id && c.subject === course.subject)
    .sort((a, b) => Number(a.isFocused) - Number(b.isFocused) || b.learners - a.learners)
    .slice(0, 4)
  const totalMin = Math.round(course.videos.reduce((s, v) => s + v.duration, 0) / 60)

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumb
        items={[
          { label: 'Academy', href: '/academy' },
          { label: 'คอร์สทั้งหมด', href: '/academy/courses' },
          { label: course.title },
        ]}
      />

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0">
          <div className="flex flex-wrap items-center gap-2 text-xs">
            <span className="rounded-md bg-brand-50 px-2 py-1 font-semibold text-brand-700">
              {course.isFocused ? 'คอร์สเจาะหัวข้อ' : 'คอร์ส'} · {subjectName(course.subject)}
            </span>
            <span className="rounded-md bg-slate-100 px-2 py-1 font-semibold text-slate-700">
              ระดับ {course.minCefrLevel}{course.maxCefrLevel ? `–${course.maxCefrLevel}` : course.subject === 'ai' ? '' : '+'}
            </span>
            {free && <span className="rounded-md bg-emerald-500 px-2 py-1 font-bold text-white">ฟรี</span>}
          </div>
          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">{course.title}</h1>
          <p className="mt-3 text-lg text-slate-600">{course.description}</p>

          {course.instructorName && (
            <p className="mt-4 text-sm text-slate-600">โดย <span className="font-semibold text-slate-900">{course.instructorName}</span></p>
          )}
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-600">
            <span className="rounded-full bg-band px-2.5 py-0.5 text-xs font-medium text-slate-700">{course.minCefrLevel}</span>
            <span className="inline-flex items-center gap-1.5"><TopicIcon name="media" className="h-4 w-4" />{course.videos.length} บทเรียน</span>
            <span className="inline-flex items-center gap-1.5"><TopicIcon name="people" className="h-4 w-4" />{card.learners.toLocaleString('th-TH')} ผู้ลงทะเบียน</span>
            <span>ยังไม่มีรีวิว</span>
          </div>
          <div className="mt-4 flex flex-wrap gap-2">
            <ShareButton title={course.title} />
            <FavoriteToggleWide courseId={course.id} />
          </div>

          <div className="mt-8 lg:hidden">
            <CourseCover course={card} large />
          </div>

          <div className="mt-10">
            <CourseTabs
              counts={{ content: course.videos.length, review: 0 }}
              detail={
                <div className="space-y-8">
                  <Collapsible>
                  <div className="space-y-8">
                  <section>
                    <h2 className="text-lg font-bold text-slate-900">รายละเอียดคอร์ส</h2>
                    <p className="mt-2 leading-relaxed text-slate-600">{course.description}</p>
                  </section>
                  {outcomes.length > 0 && (
                    <section>
                      <h2 className="text-lg font-bold text-slate-900">สิ่งที่จะได้เรียน</h2>
                      <ul className="mt-3 grid gap-2 sm:grid-cols-2">
                        {outcomes.map((o) => (
                          <li key={o} className="flex gap-2 text-slate-700">
                            <span className="mt-0.5 text-brand-700">✓</span>{o}
                          </li>
                        ))}
                      </ul>
                    </section>
                  )}
                  {topics.length > 0 && (
                    <section>
                      <h2 className="text-lg font-bold text-slate-900">หัวข้อที่ครอบคลุม</h2>
                      <div className="mt-3 flex flex-wrap gap-2">
                        {topics.map((t) => (
                          <span key={t} className="rounded-full border border-slate-200 px-3 py-1 text-sm text-slate-700">{topicLabel(t)}</span>
                        ))}
                      </div>
                    </section>
                  )}
                  <section>
                    <h2 className="text-lg font-bold text-slate-900">เหมาะกับใคร</h2>
                    {course.subject === 'ai' ? (
                      <p className="mt-2 text-slate-600">
                        คอร์สระดับ{course.minCefrLevel} เหมาะกับคนทำงาน ครู และผู้บริหารที่อยากใช้ AI กับงานจริง
                        ไม่ต้องมีพื้นฐานเขียนโปรแกรม —{' '}
                        <Link href="/training" className="font-medium text-brand-700 hover:underline">ดูหลักสูตรอบรมแบบองค์กร</Link>
                      </p>
                    ) : (
                      <p className="mt-2 text-slate-600">
                        ผู้เรียนที่วัดระดับวิชา{subjectName(course.subject)}ได้ {course.minCefrLevel} ขึ้นไป
                        หรือยังตอบหัวข้อในคอร์สนี้ผิดบ่อย —{' '}
                        <Link href={`/assessment?subject=${course.subject}`} className="font-medium text-brand-700 hover:underline">วัดระดับฟรีก่อนสมัคร</Link>
                      </p>
                    )}
                  </section>
                  </div>
                  </Collapsible>
                </div>
              }
              content={
                course.videos.length === 0 ? (
                  <p className="text-slate-500">ผู้สอนกำลังเพิ่มบทเรียนของคอร์สนี้</p>
                ) : (
                  <div>
                    <p className="text-sm text-slate-500">{course.videos.length} บทเรียน · รวมประมาณ {totalMin} นาที</p>
                    <ol className="mt-3 divide-y divide-slate-200 overflow-hidden rounded-xl border border-slate-200 bg-white">
                      {course.videos.map((v, i) => (
                        <li key={v.id} className="flex items-center gap-4 px-4 py-3">
                          <span className="flex h-8 w-8 shrink-0 items-center justify-center rounded-full bg-slate-100 text-sm font-semibold text-slate-600">{i + 1}</span>
                          <span className="flex-1 text-slate-800">{v.title}</span>
                          <span className="text-sm text-slate-500">{Math.max(1, Math.round(v.duration / 60))} นาที</span>
                          <span aria-hidden className="text-slate-400">{enrollment?.status === 'active' ? '▶' : '🔒'}</span>
                        </li>
                      ))}
                    </ol>
                  </div>
                )
              }
              review={
                <div className="rounded-xl border border-dashed border-slate-300 p-10 text-center">
                  <p className="font-semibold text-slate-900">ยังไม่มีรีวิว</p>
                  <p className="mt-1 text-sm text-slate-500">ซื้อคอร์สนี้แล้วจึงจะเขียนรีวิวได้</p>
                </div>
              }
            />
          </div>
        </div>

        {/* กล่องซื้อคอร์สด้านขวา */}
        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="hidden overflow-hidden rounded-2xl lg:mb-6 lg:block"><CourseCover course={card} /></div>
          <h2 className="text-xl font-bold text-slate-900">เลือกแพ็กเกจ</h2>
          <div className="mt-4 rounded-3xl border border-slate-200 bg-white p-6 shadow-card">
            <div className="flex items-center gap-2">
              <p className="text-lg font-bold text-slate-900">คอร์สออนไลน์</p>
              <span className="rounded-full bg-band px-2.5 py-0.5 text-xs font-medium text-slate-700">เรียนออนไลน์</span>
            </div>
            <p className="mt-3 text-3xl font-bold text-brand-600">{free ? 'ฟรี' : formatTHB(course.price)}</p>
            <p className="mt-1 text-sm text-slate-500">เรียนผ่านวิดีโอ เริ่มได้ทันทีหลังชำระเงิน</p>
            <div className="mt-4 space-y-3 rounded-2xl border border-slate-200 p-4">
              <div className="flex items-center justify-between gap-2">
                <p className="text-sm font-semibold text-slate-900">คอร์สออนไลน์</p>
                <span className="inline-flex items-center gap-1 rounded-full bg-band px-2.5 py-1 text-xs font-medium text-slate-700">
                  <svg viewBox="0 0 24 24" className="h-3.5 w-3.5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round" aria-hidden="true"><path d="M3 7h12v10H3zM15 10.5l6-3.5v10l-6-3.5" /></svg>
                  ออนไลน์
                </span>
              </div>
              <p className="text-sm text-slate-600"><span className="font-semibold text-slate-800">บทเรียน:</span> {course.videos.length} บท · ดูซ้ำได้ไม่จำกัด</p>
              <p className="text-sm font-semibold text-brand-700">เปิดรับสมัคร · ผู้ลงทะเบียน {card.learners.toLocaleString('th-TH')} คน</p>
              {enrollment ? (
                <>
                  <span className={`inline-flex rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusStyle(enrollment.status)}`}>
                    {statusLabel(enrollment.status)}
                  </span>
                  {enrollment.status === 'active' ? (
                    <Link href={`/courses/${course.id}`} className="btn btn-primary w-full">เข้าเรียน ({enrollment.progress}%)</Link>
                  ) : (
                    <Link href={`/enroll/${course.id}`} className="btn btn-primary w-full">ดูสถานะการชำระเงิน</Link>
                  )}
                </>
              ) : (
                <>
                  {free ? (
                    <Link href={`/enroll/${course.id}`} className="btn btn-primary w-full">ลงทะเบียนเรียนฟรี</Link>
                  ) : (
                    <AddToCartButton courseId={course.id} free={free} />
                  )}
                </>
              )}
            </div>
          </div>
        </aside>
      </div>

      {related.length > 0 && (
        <section className="mt-14 border-t border-slate-200 pt-10">
          <h2 className="text-2xl font-bold tracking-tight text-slate-900">คอร์สอื่นที่น่าสนใจ</h2>
          <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {related.map((c) => <AcademyCourseCard key={c.id} course={c} />)}
          </div>
        </section>
      )}
    </main>
  )
}
