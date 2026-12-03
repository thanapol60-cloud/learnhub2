import type { Metadata } from 'next'
import Link from 'next/link'
import { loadAcademyCourses } from '@/lib/academy-courses'
import { AcademyCourse, AcademyCourseCard, CourseCover, subjectName } from '@/components/academy-course-card'
import { SessionCard } from '@/components/academy-session-card'
import { ProductCard } from '@/components/academy-product-card'
import { formatTHB } from '@/lib/enrollment-status'
import { LiveSession, pastSessions, upcomingSessions } from '@/lib/academy-schedule'
import { DIGITAL_PRODUCTS, PRODUCT_TYPE_LABEL, ProductType } from '@/lib/academy-products'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'LearnHub Academy — เรียนรู้จากผู้สอนตัวจริง',
  description: 'คอร์สออนไลน์และรอบอบรมสดด้าน AI สำหรับคนทำงาน ครู และองค์กร',
}

function SectionHead({ kicker, title, sub, href, cta = 'ดูเพิ่มเติม' }: { kicker: string; title: string; sub: string; href: string; cta?: string }) {
  return (
    <div className="flex flex-wrap items-end justify-between gap-3">
      <div>
        <span className="text-[0.7rem] font-semibold uppercase tracking-[0.12em] text-brand-700">{kicker}</span>
        <h2 className="mt-1 text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">{title}</h2>
        <p className="mt-1 text-slate-500">{sub}</p>
      </div>
      <Link href={href} className="btn btn-secondary btn-sm shrink-0">{cta}</Link>
    </div>
  )
}

function Section(props: { kicker: string; title: string; sub: string; href: string; cta?: string; children: React.ReactNode }) {
  return (
    <section className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <SectionHead {...props} />
      <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">{props.children}</div>
    </section>
  )
}

const courseCards = (list: AcademyCourse[]) => list.map((c) => <AcademyCourseCard key={c.id} course={c} />)
const sessionCards = (list: LiveSession[]) => list.map((s) => <SessionCard key={s.id} session={s} />)

export default async function AcademyPage() {
  const courses = await loadAcademyCourses()
  const ai = courses.filter((c) => c.subject === 'ai')
  const popular = [...courses].sort((a, b) => b.learners - a.learners || Number(b.subject === 'ai') - Number(a.subject === 'ai'))
  // คอร์สเด่น: คอร์ส AI หลักที่มีผู้เรียนมากที่สุดและมีคำอธิบายจริง
  const featured =
    [...ai].sort((a, b) => b.learners - a.learners).find((c) => !c.isFocused && c.price > 0 && c.description.length >= 40) ?? popular[0]

  const upcoming = upcomingSessions(12)
  const soon = upcoming.slice(0, 3)
  const ended = pastSessions(6)
  const withVideo = [...ai, ...courses.filter((c) => c.subject !== 'ai')].filter((c) => (c.lessons ?? 0) >= 2)
  const recommended = ai.filter((c) => !c.isFocused)
  const fundamentals = courses.filter((c) => (c.subject === 'math' || c.subject === 'science') && !c.isFocused)
  const shopTypes: ProductType[] = ['ebook', 'prompt', 'code']

  return (
    <main>
      {featured && (
        <section className="relative overflow-hidden border-b border-slate-200">
          <div className="pointer-events-none absolute inset-0 bg-gradient-to-br from-band via-alt to-slate-50" />
          <div className="relative mx-auto grid max-w-6xl items-center gap-10 px-4 py-12 sm:px-6 sm:py-16 lg:grid-cols-2">
            <div>
              <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl lg:text-5xl">{featured.title}</h1>
              <p className="mt-4 max-w-xl text-base text-slate-500 sm:text-lg">{featured.description}</p>
              <div className="mt-5 flex flex-wrap items-center gap-3">
                <span className="inline-flex items-center gap-1 rounded-full bg-band px-2 py-0.5 text-[11px] font-medium text-slate-700">
                  เรียนออนไลน์ · {subjectName(featured.subject)}
                </span>
                <span className="text-2xl font-bold text-brand-700">{featured.price > 0 ? formatTHB(featured.price) : 'ฟรี'}</span>
              </div>
              <div className="mt-7 flex flex-wrap gap-3">
                <Link href={`/academy/courses/${featured.id}`} className="btn btn-primary">สมัครเรียน →</Link>
                <Link href={`/academy/courses/${featured.id}`} className="btn btn-secondary">ดูรายละเอียด</Link>
              </div>
            </div>
            <div className="overflow-hidden rounded-2xl border border-slate-200 shadow-raised">
              <CourseCover course={featured} large />
            </div>
          </div>
        </section>
      )}

      <Section kicker="Live" title="คอร์สใหม่" sub="คอร์สล่าสุด" href="/academy/courses">
        {courseCards([...ai].sort((a, b) => Number(a.isFocused) - Number(b.isFocused)).slice(0, 6))}
      </Section>
      {soon.length > 0 && (
        <Section kicker="Live" title="ใกล้เริ่ม" sub="รอบที่กำลังจะเริ่มเร็ว ๆ นี้" href="/academy/schedule">
          {sessionCards(soon)}
        </Section>
      )}
      {upcoming.length > 0 && (
        <Section kicker="Live" title="เปิดรับสมัคร" sub="รอบที่ยังเปิดรับ เรียงตามเวลา" href="/academy/schedule">
          {sessionCards(upcoming.slice(0, 6))}
        </Section>
      )}
      <Section kicker="Live" title="คอร์สยอดนิยม" sub="ผู้ลงทะเบียนสูงสุด" href="/academy/courses?sort=popular">
        {courseCards(popular.slice(0, 6))}
      </Section>
      {ended.length > 0 && (
        <Section kicker="Live" title="จบการอบรม" sub="รอบที่จัดไปแล้ว" href="/academy/schedule">
          {sessionCards(ended)}
        </Section>
      )}
      <Section kicker="Live" title="ย้อนหลัง" sub="ดูวิดีโอบทเรียนย้อนหลังได้" href="/academy/courses">
        {courseCards(withVideo.slice(0, 6))}
      </Section>
      <Section kicker="Course" title="คอร์สแนะนำ" sub="เรียนรู้จากผู้สอนตัวจริง" href="/academy/courses?type=ai" cta="ดูคอร์สทั้งหมด">
        {courseCards(recommended.slice(0, 6))}
      </Section>
      {fundamentals.length > 0 && (
        <Section kicker="Course" title="คณิตศาสตร์และวิทยาศาสตร์" sub="คอร์สตามระดับที่วัดได้จากแบบประเมิน" href="/academy/courses?type=math">
          {courseCards(fundamentals.slice(0, 6))}
        </Section>
      )}
      {shopTypes.map((type) => (
        <Section key={type} kicker="Digital Shop" title={PRODUCT_TYPE_LABEL[type]} sub="รับได้ทันทีหลังสั่งซื้อ" href={`/academy/store?type=${type}`} cta="ดูร้านค้าทั้งหมด">
          {DIGITAL_PRODUCTS.filter((p) => p.type === type).slice(0, 3).map((p) => <ProductCard key={p.id} product={p} />)}
        </Section>
      ))}
    </main>
  )
}
