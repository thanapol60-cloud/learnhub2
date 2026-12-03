import Link from 'next/link'
import { BrandMark } from './brand-mark'
import { SITE_PROFILE } from '@/lib/site-profile'
import { TOPICS, AUDIENCES } from '@/lib/speaking-topics'

// footer แบบหลายคอลัมน์: แนะนำทีม + หัวข้อบรรยาย + สำหรับหน่วยงาน + เกี่ยวกับ + แพลตฟอร์มเรียน
const ABOUT_LINKS = [
  { href: '/about', label: 'เกี่ยวกับเรา' },
  { href: '/portfolio', label: 'ผลงานการอบรม' },
  { href: '/articles', label: 'บทความ' },
  { href: '/systems', label: 'ระบบที่พัฒนา' },
  { href: '/faq', label: 'คำถามที่พบบ่อย' },
  { href: '/contact', label: 'ติดต่อเชิญวิทยากร' },
]

const PLATFORM_LINKS = [
  { href: '/academy', label: 'หน้าแรก Academy' },
  { href: '/assessment', label: 'แบบประเมินระดับ' },
  { href: '/academy/courses', label: 'คอร์สออนไลน์' },
  { href: '/academy/schedule', label: 'ตารางเรียนสด' },
  { href: '/academy/library', label: 'คลังของฉัน' },
  { href: '/writing', label: 'ฝึกเขียนกับ AI' },
  { href: '/dashboard', label: 'ความก้าวหน้าของฉัน' },
]

function Column({ title, links }: { title: string; links: { href: string; label: string }[] }) {
  return (
    <div>
      <p className="mb-4 text-sm font-semibold text-slate-900">{title}</p>
      <ul className="space-y-2.5 text-sm text-slate-600">
        {links.map((l) => (
          <li key={l.href}>
            <Link href={l.href} className="transition-colors hover:text-brand-700">
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  )
}

export function SiteFooter() {
  const tel = SITE_PROFILE.phone.replace(/[^0-9+]/g, '')
  return (
    <footer className="border-t border-slate-200 bg-alt">
      <div className="container-page grid gap-10 py-14 md:grid-cols-2 lg:grid-cols-[1.4fr_1fr_1fr_1fr_1fr]">
        <div>
          <div className="flex items-center gap-3">
            <BrandMark className="h-11 w-11 rounded-full !bg-brand-600 !text-brand-950" />
            <div className="leading-tight">
              <p className="font-bold text-slate-900">{SITE_PROFILE.name}</p>
              <p className="text-sm text-slate-500">หลักสูตรอบรมและระบบวัดระดับ</p>
            </div>
          </div>
          <p className="mt-5 max-w-xs text-sm leading-relaxed text-slate-600">{SITE_PROFILE.bio}</p>
          {SITE_PROFILE.phone && (
            <a href={`tel:${tel}`} className="mt-5 inline-block text-lg font-semibold text-brand-700 hover:underline">
              {SITE_PROFILE.phone}
            </a>
          )}
          {SITE_PROFILE.email && <p className="mt-1 text-sm text-slate-600">{SITE_PROFILE.email}</p>}
        </div>

        <Column
          title="หัวข้อบรรยาย"
          links={[
            ...TOPICS.slice(0, 5).map((t) => ({ href: `/topics/${t.slug}`, label: t.title })),
            { href: '/topics', label: 'ดูทุกหัวข้อ →' },
          ]}
        />
        <Column title="สำหรับหน่วยงาน" links={AUDIENCES.map((a) => ({ href: `/for/${a.slug}`, label: a.label }))} />
        <Column title="เกี่ยวกับ" links={ABOUT_LINKS} />
        <Column title="LearnHub Academy" links={PLATFORM_LINKS} />
      </div>

      <div className="border-t border-slate-200">
        <div className="container-page flex flex-col gap-2 py-5 text-xs text-slate-500 sm:flex-row sm:justify-between">
          <p>© {new Date().getFullYear()} LearnHub สงวนลิขสิทธิ์</p>
          <p>ผลงานและข้อมูลติดต่อบนเว็บนี้เป็นข้อมูลตัวอย่างสำหรับงานนำเสนอ</p>
        </div>
      </div>
    </footer>
  )
}
