import Link from 'next/link'
import { SITE_PROFILE } from '@/lib/site-profile'
import { TopicIcon } from './icons'

// แถบติดต่อท้ายทุกหน้า: ข้อความเชิญ + การ์ดผู้ประสานงาน
export function ContactBand() {
  const tel = SITE_PROFILE.phone.replace(/[^0-9+]/g, '')
  return (
    <section className="section border-t border-slate-200">
      <div className="container-page grid items-center gap-10 lg:grid-cols-[1.2fr_1fr]">
        <div>
          <h2 className="text-3xl font-bold tracking-tight text-slate-900 sm:text-[2.1rem]">
            ให้เราช่วยวางแผนการอบรมให้หน่วยงานของคุณ
          </h2>
          <p className="mt-4 max-w-xl leading-relaxed text-slate-700">
            เปิดรับงานวิทยากรทั้งภาครัฐและเอกชน แจ้งชื่อหน่วยงาน วันที่ หัวข้อ จำนวนผู้เรียน และรูปแบบ Online หรือ
            In-house ทีมงานจะตรวจคิวและคุยรายละเอียดกับคุณต่อ
          </p>
          <div className="mt-6 flex flex-wrap gap-3">
            <Link href="/contact" className="btn btn-primary">เชิญเป็นวิทยากร</Link>
            <Link href="/training" className="btn btn-secondary">ดูหลักสูตรแนะนำ</Link>
          </div>
        </div>

        <div className="card p-6 shadow-raised">
          <div className="flex items-center gap-4">
            <span className="icon-tile h-14 w-14 rounded-full">
              <TopicIcon name="people" className="h-7 w-7" />
            </span>
            <div>
              <p className="text-lg font-semibold text-slate-900">ฝ่ายประสานงานอบรม</p>
              <p className="text-sm text-slate-500">ทีมวิทยากร LearnHub</p>
            </div>
          </div>
          {SITE_PROFILE.phone && (
            <p className="mt-5 text-3xl font-bold tracking-tight text-brand-700">{SITE_PROFILE.phone}</p>
          )}
          <p className="mt-1 text-sm text-slate-600">{SITE_PROFILE.hours}</p>
          <div className="mt-5 grid gap-2 sm:grid-cols-2">
            {SITE_PROFILE.phone && <a href={`tel:${tel}`} className="btn btn-primary">โทรหาทีมงาน</a>}
            {SITE_PROFILE.email && <a href={`mailto:${SITE_PROFILE.email}`} className="btn btn-secondary">ส่งอีเมล</a>}
          </div>
        </div>
      </div>
    </section>
  )
}
