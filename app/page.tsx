import Link from 'next/link'
import { courseSubjectName } from '@/lib/course-subjects'
import { prisma } from '@/lib/db'
import { SiteHeader } from '@/components/site-header'
import { SiteFooter } from '@/components/site-footer'
import { ContactBand } from '@/components/contact-band'
import { TrainingCard } from '@/components/training-card'
import { TopicIcon } from '@/components/icons'
import { SITE_PROFILE, SITE_STATS } from '@/lib/site-profile'
import { TRAINING_PROGRAMS } from '@/lib/training-programs'
import { TOPICS } from '@/lib/speaking-topics'
import { formatThaiDate, PORTFOLIO_CATEGORIES, PORTFOLIO_CATEGORY_KEYS } from '@/lib/portfolio'
import { SUBJECTS, isSubjectKey } from '@/lib/subjects'
import { formatTHB } from '@/lib/enrollment-status'

// หน้าแรกอ่านผลงานและคอร์สจากฐานข้อมูลทุกครั้ง ผู้ดูแลเพิ่มแล้วขึ้นทันที
export const dynamic = 'force-dynamic'

const SERVICES = [
  {
    icon: 'building',
    title: 'In-house Training',
    body: 'อบรมที่หน่วยงานหรือสถานที่ที่กำหนด เริ่มจากวัดระดับผู้เรียน แล้วฝึกกับโจทย์งานจริงของแต่ละฝ่าย',
    href: '/training',
    cta: 'ดูหลักสูตร →',
  },
  {
    icon: 'online',
    title: 'Online Live Training',
    body: 'อบรมสดออนไลน์สำหรับผู้เรียนหลายพื้นที่ มีทีมผู้ช่วยตอบคำถามและติดตามผู้เรียนระหว่างฝึก',
    href: '/training',
    cta: 'ดูหลักสูตร →',
  },
  {
    icon: 'pen',
    title: 'ออกแบบหลักสูตรเฉพาะหน่วยงาน',
    body: 'ปรับหัวข้อ ระดับ และระยะเวลาตามผลวัดระดับของกลุ่ม พร้อมเตรียมวิทยากรภายในเพื่อขยายผลต่อ',
    href: '/contact',
    cta: 'ปรึกษาทีมงาน →',
  },
]

const GALLERY = [
  { src: '/images/site/portfolio-government.webp', caption: 'อบรมบุคลากรภาครัฐ' },
  { src: '/images/site/portfolio-corporate.webp', caption: 'เวิร์กช็อปในองค์กร' },
  { src: '/images/site/portfolio-university.webp', caption: 'วัดระดับนักศึกษาใหม่' },
  { src: '/images/site/hero-training.webp', caption: 'ดูแลผู้เรียนระหว่างฝึกปฏิบัติ' },
]

const PLATFORM = [
  { icon: 'teach', title: 'แบบประเมินระดับ', body: 'อังกฤษ คณิต วิทย์ ปรับความยากตามคำตอบ', href: '/assessment' },
  { icon: 'media', title: 'คอร์สออนไลน์', body: 'เรียนด้วยตัวเองตามระดับที่วัดได้', href: '/courses' },
  { icon: 'pen', title: 'ฝึกเขียนกับ AI', body: 'ประเมินระดับงานเขียนและแก้รายประโยค', href: '/writing' },
  { icon: 'chart', title: 'ติดตามความก้าวหน้า', body: 'ดูพัฒนาการรายวิชาและรายหัวข้อ', href: '/dashboard' },
]

export default async function Home() {
  const [portfolio, courses] = await Promise.all([
    prisma.portfolioItem.findMany({ orderBy: { eventDate: 'desc' } }),
    prisma.course.findMany({
      orderBy: { createdAt: 'desc' },
      take: 3,
      select: { id: true, title: true, subject: true, minCefrLevel: true, price: true, duration: true },
    }),
  ])

  const organizations = Array.from(new Set(portfolio.map((p) => p.organization)))
  const categoryCounts = PORTFOLIO_CATEGORY_KEYS.map((key) => ({
    key,
    label: PORTFOLIO_CATEGORIES[key],
    count: portfolio.filter((p) => p.category === key).length,
  })).filter((c) => c.count > 0)

  return (
    <div className="min-h-screen bg-slate-50">
      <SiteHeader />

      {/* 1. Hero: ข้อความซ้าย รูปวิทยากรขวา พร้อมป้ายลอย */}
      <section className="hero-grid bg-alt">
        <div className="container-page grid items-center gap-12 py-14 lg:grid-cols-[1.25fr_1fr] lg:py-20">
          <div>
            <p className="pill">
              <span className="h-2 w-2 rounded-full bg-emerald-500" aria-hidden="true" />
              เปิดรับงานวิทยากร ภาครัฐและเอกชน · Online และ In-house
            </p>
            <h1 className="mt-6 text-[2.4rem] font-bold leading-[1.25] tracking-tight text-slate-900 sm:text-[3.05rem]">
              หลักสูตรอบรม <span className="text-brand-600">AI</span> และการวัดระดับ สำหรับองค์กร
            </h1>
            <p className="mt-4 text-xl font-semibold leading-snug text-brand-700 sm:text-[1.36rem]">
              ทีมวิทยากรที่ช่วยให้หน่วยงานของคุณรู้พื้นฐานผู้เรียนก่อนสอน และใช้ AI กับงานจริงได้
            </p>
            <p className="mt-4 max-w-2xl leading-relaxed text-slate-700">
              นำทีมโดย <strong className="text-slate-900">หัวหน้าทีมวิทยากร LearnHub</strong> ผู้ออกแบบระบบวัดระดับแบบปรับความยาก
              พร้อมทีมวิทยากรภาษาอังกฤษ คณิตศาสตร์ วิทยาศาสตร์ และผู้ช่วยดูแลผู้เรียนระหว่างฝึกปฏิบัติ
            </p>
            <div className="mt-7 flex flex-wrap gap-3">
              <Link href="/contact" className="btn btn-primary">เชิญเป็นวิทยากร</Link>
              <Link href="/training" className="btn btn-secondary">ดูหลักสูตรแนะนำ</Link>
            </div>
          </div>

          <div className="relative mx-auto w-full max-w-[22rem]">
            {SITE_PROFILE.photo && (
              // eslint-disable-next-line @next/next/no-img-element
              <img
                src={SITE_PROFILE.photo}
                alt="หัวหน้าทีมวิทยากร LearnHub"
                className="aspect-[4/5] w-full rounded-2xl object-cover object-top shadow-raised"
              />
            )}
            {[
              { label: 'AI for Work', icon: 'spark', pos: '-left-6 top-10' },
              { label: 'วัดระดับ', icon: 'chart', pos: '-right-4 top-1/3' },
              { label: 'Automation', icon: 'flow', pos: '-left-8 bottom-24' },
            ].map((chip) => (
              <span
                key={chip.label}
                className={`absolute hidden items-center gap-2 rounded-full border border-slate-200 bg-white py-1 pl-1 pr-3.5 text-[0.8rem] font-semibold text-slate-900 shadow-raised sm:inline-flex ${chip.pos}`}
              >
                <span className="flex h-7 w-7 items-center justify-center rounded-full bg-brand-50 text-brand-700">
                  <TopicIcon name={chip.icon} className="h-4 w-4" />
                </span>
                {chip.label}
              </span>
            ))}
            <span className="absolute -bottom-4 left-1/2 -translate-x-1/2 whitespace-nowrap rounded-[0.7rem] border border-slate-200 bg-white px-4 py-1.5 text-sm font-semibold text-slate-900 shadow-raised">
              หัวหน้าทีมวิทยากร
            </span>
          </div>
        </div>
      </section>

      {/* 2. แถบตัวเลข */}
      <section aria-label="ผลงานโดยสรุป" className="border-y border-slate-200 bg-band">
        <dl className="container-page grid grid-cols-2 gap-y-8 py-9 lg:grid-cols-4">
          {SITE_STATS.map((s) => (
            <div key={s.label} className="flex flex-col items-center text-center">
              <TopicIcon name={s.icon} className="h-6 w-6 text-brand-700" />
              <dd className="mt-2 text-4xl font-bold tracking-tight text-brand-600">{s.value}</dd>
              <dt className="mt-1 text-sm text-slate-600">{s.label}</dt>
            </div>
          ))}
        </dl>
      </section>

      {/* 3. หน่วยงานที่เคยเชิญ */}
      <section className="section">
        <div className="container-page">
          <div className="section-head">
            <h2 className="section-title">หน่วยงานที่เคยเชิญเป็นวิทยากร</h2>
            <Link href="/portfolio" className="link-arrow">ดูทั้ง {organizations.length} หน่วยงาน →</Link>
          </div>
          <ul className="flex flex-wrap gap-3">
            {organizations.map((org) => (
              <li key={org} className="flex items-center gap-3 rounded-xl border border-slate-200 bg-white px-4 py-3 text-sm font-medium text-slate-800">
                <span className="icon-tile h-8 w-8 rounded-lg" aria-hidden="true">
                  <TopicIcon name="building" className="h-4 w-4" />
                </span>
                {org}
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 4. บริการ */}
      <section className="section section-alt">
        <div className="container-page">
          <p className="section-kicker">บริการของเรา</p>
          <h2 className="section-title">เลือกรูปแบบการอบรมที่เหมาะกับหน่วยงาน</h2>
          <div className="mt-10 grid gap-6 md:grid-cols-3">
            {SERVICES.map((s) => (
              <div key={s.title} className="card card-hover flex flex-col p-7">
                <span className="icon-tile"><TopicIcon name={s.icon} className="h-6 w-6" /></span>
                <h3 className="mt-5 text-xl font-semibold text-slate-900">{s.title}</h3>
                <p className="mt-2 flex-1 leading-relaxed text-slate-600">{s.body}</p>
                <Link href={s.href} className="link-arrow mt-5">{s.cta}</Link>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 5. หลักสูตรแนะนำ */}
      <section className="section">
        <div className="container-page">
          <div className="section-head">
            <div>
              <p className="section-kicker">หลักสูตรแนะนำ</p>
              <h2 className="section-title">เลือกหลักสูตรให้หน่วยงานของคุณ</h2>
              <p className="mt-2 text-slate-600">เริ่มจากหลักสูตรเหล่านี้ แล้วปรับเนื้อหาและระยะเวลาให้ตรงกับงานจริงได้</p>
            </div>
            <Link href="/training" className="link-arrow">ดูหลักสูตรทั้งหมด →</Link>
          </div>
          <ul className="grid gap-6 md:grid-cols-2 xl:grid-cols-3">
            {TRAINING_PROGRAMS.slice(0, 3).map((p) => (
              <li key={p.slug}><TrainingCard program={p} /></li>
            ))}
          </ul>
        </div>
      </section>

      {/* 6. ผลงานบรรยาย */}
      <section className="section section-alt">
        <div className="container-page">
          <div className="section-head">
            <div>
              <p className="section-kicker">ผลงานบรรยาย</p>
              <h2 className="section-title">ผ่านงานจริงมาแล้วทุกกลุ่มผู้จัด</h2>
              <p className="mt-2 max-w-2xl text-slate-600">
                จัดได้ทั้งเวทีใหญ่และห้องปฏิบัติการ ผู้เรียนได้ลองกับงานของตัวเองโดยมีทีมช่วยดูถึงหน้าจอ
              </p>
            </div>
            <Link href="/portfolio" className="link-arrow">ดูผลงานทั้งหมด →</Link>
          </div>

          <dl className="grid grid-cols-2 gap-4 lg:grid-cols-5">
            {categoryCounts.map((c) => (
              <div key={c.key} className="card p-5">
                <dd className="text-3xl font-bold text-brand-600">{c.count}</dd>
                <dt className="mt-1 text-sm text-slate-600">ครั้ง · {c.label}</dt>
              </div>
            ))}
          </dl>

          <ul className="mt-8 grid grid-cols-2 gap-4 lg:grid-cols-4">
            {GALLERY.map((g) => (
              <li key={g.src} className="group relative overflow-hidden rounded-xl">
                {/* eslint-disable-next-line @next/next/no-img-element */}
                <img src={g.src} alt={g.caption} loading="lazy" className="aspect-[4/3] w-full object-cover transition-transform duration-300 group-hover:scale-105" />
                <span className="absolute inset-x-0 bottom-0 bg-gradient-to-t from-black/75 to-transparent p-3 pt-8 text-sm font-medium text-white">
                  {g.caption}
                </span>
              </li>
            ))}
          </ul>

          <h3 className="mt-12 text-lg font-semibold text-slate-900">งานล่าสุด</h3>
          <ul className="mt-4 divide-y divide-slate-200 border-y border-slate-200">
            {portfolio.slice(0, 6).map((p) => (
              <li key={p.id} className="grid gap-1 py-4 sm:grid-cols-[11rem_1fr] sm:gap-6">
                <p className="text-sm font-medium text-brand-700">{formatThaiDate(p.eventDate)}</p>
                <div>
                  <p className="font-medium text-slate-900">{p.title}</p>
                  <p className="text-sm text-slate-500">{p.organization}</p>
                </div>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 7. ทีมวิทยากร */}
      <section className="section">
        <div className="container-page grid items-center gap-10 lg:grid-cols-[1fr_1.5fr]">
          {SITE_PROFILE.photo && (
            // eslint-disable-next-line @next/next/no-img-element
            <img
              src={SITE_PROFILE.photo}
              alt="หัวหน้าทีมวิทยากร LearnHub"
              className="mx-auto aspect-square w-full max-w-sm rounded-2xl object-cover shadow-raised"
            />
          )}
          <div>
            <p className="section-kicker">ทีมวิทยากร</p>
            <h2 className="section-title">นำทีมโดยหัวหน้าทีมวิทยากร LearnHub</h2>
            <p className="mt-5 leading-relaxed text-slate-700">
              ผู้ออกแบบระบบวัดระดับแบบปรับความยากของ LearnHub และหลักสูตรอบรมที่เริ่มจากผลประเมินจริงของผู้เรียน
              ทำงานร่วมกับวิทยากรภาษาอังกฤษ คณิตศาสตร์ และวิทยาศาสตร์ เพื่อให้แต่ละหน่วยงานได้เนื้อหาตรงกับพื้นฐานของกลุ่ม
            </p>
            <p className="mt-4 leading-relaxed text-slate-700">
              เราทำงานเป็นทีมวิทยากรและผู้ช่วย จัดจำนวนตามขนาดของงาน ผู้เรียนจึงได้รับการดูแลตลอดช่วงฝึกปฏิบัติ
            </p>
            <Link href="/about" className="btn btn-secondary mt-7">ดูประวัติทีมวิทยากร</Link>
          </div>
        </div>
      </section>

      {/* 8. หัวข้อบรรยาย */}
      <section className="section section-alt">
        <div className="container-page">
          <p className="section-kicker">หัวข้อบรรยาย</p>
          <h2 className="section-title">เน้นการวัดระดับและ AI เพื่อการทำงาน ปรับตามโจทย์ของหน่วยงาน</h2>
          <ul className="mt-10 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
            {TOPICS.map((t) => (
              <li key={t.slug}>
                <Link href={`/topics/${t.slug}`} className="card card-hover flex h-full gap-4 p-6">
                  <span className="icon-tile"><TopicIcon name={t.icon} className="h-6 w-6" /></span>
                  <div>
                    <h3 className="font-semibold text-slate-900">{t.title}</h3>
                    <p className="mt-1.5 text-sm leading-relaxed text-slate-600">{t.summary}</p>
                    <p className="link-arrow mt-3">เคยจัด {t.sessions} ครั้ง →</p>
                  </div>
                </Link>
              </li>
            ))}
          </ul>
        </div>
      </section>

      {/* 9. แพลตฟอร์มเรียน (LearnHub Academy) */}
      <section className="section section-alt border-t border-slate-200">
        <div className="container-page grid gap-12 lg:grid-cols-2">
          <div>
            <p className="section-kicker">เกี่ยวกับ LearnHub Academy</p>
            <h2 className="section-title">LearnHub Academy คืออะไร</h2>
            <p className="mt-5 leading-relaxed text-slate-700">
              LearnHub Academy คือแพลตฟอร์มเรียนรู้ออนไลน์ของทีม ผู้เรียนวัดระดับภาษาอังกฤษ คณิตศาสตร์ และวิทยาศาสตร์
              แล้วได้คอร์สที่ตรงกับจุดที่ยังพลาด พร้อมผู้ช่วย AI อธิบายคำตอบและตรวจงานเขียน
            </p>
            <p className="mt-4 leading-relaxed text-slate-700">
              หน่วยงานที่เชิญไปอบรมใช้ระบบเดียวกันนี้วัดระดับผู้เรียนก่อนและหลังการอบรมได้
            </p>
            <Link href="/assessment" className="btn btn-primary mt-7">เริ่มวัดระดับฟรี</Link>
            <ul className="mt-8 grid grid-cols-2 gap-3">
              {PLATFORM.map((f) => (
                <li key={f.title}>
                  <Link href={f.href} className="card card-hover flex h-full flex-col p-4">
                    <TopicIcon name={f.icon} className="h-5 w-5 text-brand-700" />
                    <p className="mt-2 font-semibold text-slate-900">{f.title}</p>
                    <p className="text-xs text-slate-500">{f.body}</p>
                  </Link>
                </li>
              ))}
            </ul>
          </div>
          <div>
            <h3 className="text-lg font-semibold text-slate-900">คอร์สล่าสุด</h3>
            <ul className="mt-4 space-y-4">
              {courses.map((c) => (
                <li key={c.id}>
                  <Link href={`/academy/courses/${c.id}`} className="card card-hover flex items-center justify-between gap-4 p-5">
                    <div className="min-w-0">
                      <p className="line-clamp-2 font-semibold text-slate-900">{c.title}</p>
                      <p className="mt-1 text-sm text-slate-500">
                        {courseSubjectName(c.subject)} · ระดับ {c.minCefrLevel}
                        {c.duration > 0 && ` · ${c.duration} ชม.`}
                      </p>
                    </div>
                    <span className="shrink-0 rounded-full bg-brand-50 px-3 py-1 text-sm font-semibold text-brand-700">
                      {c.price > 0 ? formatTHB(c.price) : 'ฟรี'}
                    </span>
                  </Link>
                </li>
              ))}
            </ul>
            <Link href="/academy" className="link-arrow mt-5">ไปที่ LearnHub Academy →</Link>
          </div>
        </div>
      </section>

      <ContactBand />
      <SiteFooter />
    </div>
  )
}
