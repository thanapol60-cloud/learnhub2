'use client'

import Link from 'next/link'
import { AcademyEmpty } from '@/components/academy-empty'
import { CourseCover } from '@/components/academy-course-card'
import { useLocalList } from '@/lib/academy-local'
import { useAcademyCourses, useMyEnrollments } from '@/lib/academy-client'
import { formatTHB } from '@/lib/enrollment-status'

export default function CartPage() {
  const cart = useLocalList('academy-cart')
  const courses = useAcademyCourses()
  const mine = useMyEnrollments()

  const enrolled = new Set(mine.items.map((e) => e.courseId))
  const items = (courses ?? []).filter((c) => cart.ids.includes(c.id))
  const payable = items.filter((c) => !enrolled.has(c.id))
  const total = payable.reduce((s, c) => s + c.price, 0)
  const loading = !cart.ready || (cart.ids.length > 0 && courses === null)

  return (
    <main className="mx-auto max-w-[73rem] px-4 py-12 sm:px-6">
      <div className="flex items-baseline justify-between gap-4">
        <h1 className="text-2xl font-bold tracking-tight text-slate-900 sm:text-3xl">
          ตะกร้าสินค้า
          {items.length > 0 && <span className="ml-2 text-lg font-normal text-slate-500">({items.length} รายการ)</span>}
        </h1>
        {items.length > 0 && (
          <button type="button" onClick={cart.clear} className="text-sm text-slate-500 hover:text-slate-900">ล้างตะกร้า</button>
        )}
      </div>

      {loading ? (
        <p className="mt-8 text-slate-500">กำลังโหลด...</p>
      ) : items.length === 0 ? (
        <div className="mx-auto mt-10 max-w-3xl">
          <AcademyEmpty title="ตะกร้าว่างเปล่า" href="/academy/courses" cta="เลือกคอร์ส" />
        </div>
      ) : (
        <div className="mt-8 grid items-start gap-8 lg:grid-cols-[1fr_24rem]">
          <ul className="space-y-4">
            {items.map((c) => (
              <li key={c.id} className="flex items-center gap-4 rounded-3xl border border-slate-200 bg-white p-5">
                <Link href={`/academy/courses/${c.id}`} className="w-20 shrink-0 overflow-hidden rounded-xl sm:w-24">
                  <CourseCover course={c} thumb />
                </Link>
                <div className="min-w-0 flex-1">
                  <span className="rounded-md bg-band px-2 py-1 text-[11px] font-semibold text-slate-700">{c.isFocused ? 'คอร์สสั้น' : 'คอร์ส'}</span>
                  <Link href={`/academy/courses/${c.id}`} className="mt-2 line-clamp-2 block font-semibold text-slate-900 hover:text-brand-700">
                    {c.title}
                  </Link>
                  <p className="mt-1 text-sm text-slate-500">
                    คอร์สออนไลน์ · ระดับ {c.minCefrLevel}
                    {enrolled.has(c.id) && <span className="ml-2 font-medium text-emerald-700">สั่งซื้อแล้ว</span>}
                  </p>
                </div>
                <div className="flex shrink-0 flex-col items-end gap-3 self-stretch">
                  <span className="font-bold text-brand-600">{formatTHB(c.price)}</span>
                  <button type="button" onClick={() => cart.remove(c.id)} aria-label={`ลบ ${c.title} ออกจากตะกร้า`} className="rounded-lg p-1.5 text-slate-500 hover:bg-slate-100 hover:text-red-600">
                    <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                      <path d="M4 7h16M10 11v6M14 11v6M6 7l1 13h10l1-13M9 7V4h6v3" />
                    </svg>
                  </button>
                </div>
              </li>
            ))}
          </ul>

          <aside className="rounded-3xl border border-slate-200 bg-white p-6 lg:sticky lg:top-24">
            <h2 className="text-lg font-bold text-slate-900">สรุปคำสั่งซื้อ</h2>
            <dl className="mt-5 text-sm">
              <div className="flex justify-between border-b border-slate-200 pb-4">
                <dt className="text-slate-500">ราคารวม</dt>
                <dd className="font-medium text-slate-900">{formatTHB(total)}</dd>
              </div>
              <div className="flex items-center justify-between pt-4">
                <dt className="font-semibold text-slate-900">ยอดรวม</dt>
                <dd className="text-2xl font-bold text-brand-600">{formatTHB(total)}</dd>
              </div>
            </dl>
            {payable.length > 0 ? (
              <Link href="/academy/checkout" className="btn btn-primary mt-6 w-full">ดำเนินการชำระเงิน</Link>
            ) : (
              <Link href="/academy/orders" className="btn btn-primary mt-6 w-full">ดูคำสั่งซื้อของฉัน</Link>
            )}
            <Link href="/academy/courses" className="btn btn-secondary mt-3 w-full">เลือกซื้อเพิ่ม</Link>
          </aside>
        </div>
      )}
    </main>
  )
}
