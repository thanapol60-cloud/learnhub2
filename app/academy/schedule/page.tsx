import type { Metadata } from 'next'
import { Breadcrumb } from '@/components/breadcrumb'
import { todayBangkok } from '@/lib/academy-schedule'
import { ScheduleCalendar } from './schedule-calendar'

export const dynamic = 'force-dynamic'

export const metadata: Metadata = {
  title: 'ตารางเรียนสด — LearnHub Academy',
  description: 'ปฏิทินรอบอบรมสดทั้งออนไลน์และในสถานที่',
}

export default function SchedulePage() {
  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumb items={[{ label: 'Academy', href: '/academy' }, { label: 'ตารางเรียนสด' }]} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">ตารางเรียนสด</h1>
      <p className="mt-1 text-slate-500">ปฏิทินรอบอบรมสด ทั้งออนไลน์และในสถานที่ — คลิกวันที่มีรอบเพื่อดูรายละเอียด</p>
      <div className="mt-8">
        <ScheduleCalendar today={todayBangkok()} />
      </div>
      <p className="mt-8 text-xs text-slate-500">รอบอบรมในหน้านี้เป็นข้อมูลตัวอย่างสำหรับงานนำเสนอ</p>
    </main>
  )
}
