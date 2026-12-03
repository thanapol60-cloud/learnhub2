'use client'

import Link from 'next/link'
import { Breadcrumb } from '@/components/breadcrumb'
import { CourseCover, subjectName } from '@/components/academy-course-card'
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

  return (
    <main className="container-page py-10">
      <Breadcrumb items={[{ label: 'Academy', href: '/academy' }, { label: 'ตะกร้าสินค้า' }]} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">ตะกร้าสินค้า</h1>

      {!cart.ready || (cart.ids.length > 0 && courses === null) ? (
        <p className="mt-8 text-slate-500">กำลังโหลด...</p>
      ) : items.length === 0 ? (
        <div className="card mt-8 p-12 text-center">
          <p className="text-lg font-semibold text-slate-900">ตะกร้าว่างเปล่า</p>
          <p className="mt-1 text-slate-500">เพิ่มคอร์สที่สนใจลงตะกร้าจากหน้ารายละเอียดคอร์ส</p>
          <Link href="/academy/courses" className="btn btn-primary mt-5">เลือกคอร์ส</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_20rem]">
          <ul className="space-y-4">
            {items.map((c) => (
              <li key={c.id} className="card flex flex-col gap-4 overflow-hidden sm:flex-row">
                <Link href={`/academy/courses/${c.id}`} className="sm:w-48 sm:shrink-0"><CourseCover course={c} /></Link>
                <div className="flex flex-1 flex-col p-4 sm:pl-0">
                  <Link href={`/academy/courses/${c.id}`} className="font-semibold text-slate-900 hover:text-brand-700">{c.title}</Link>
                  <p className="text-sm text-slate-500">{subjectName(c.subject)} · ระดับ {c.minCefrLevel}</p>
                  <div className="mt-auto flex flex-wrap items-center justify-between gap-3 pt-3">
                    <span className="text-lg font-bold text-brand-700">{formatTHB(c.price)}</span>
                    <div className="flex items-center gap-2">
                      <button onClick={() => cart.remove(c.id)} className="btn btn-ghost btn-sm">ลบ</button>
                      {enrolled.has(c.id) ? (
                        <Link href={`/enroll/${c.id}`} className="btn btn-secondary btn-sm">ลงทะเบียนแล้ว · ดูสถานะ</Link>
                      ) : (
                        <Link href={`/enroll/${c.id}`} className="btn btn-primary btn-sm">ชำระเงินคอร์สนี้</Link>
                      )}
                    </div>
                  </div>
                </div>
              </li>
            ))}
          </ul>

          <aside className="card h-fit p-5 lg:sticky lg:top-24">
            <h2 className="font-bold text-slate-900">สรุปคำสั่งซื้อ</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-slate-500">คอร์สที่รอชำระ</dt><dd className="text-slate-900">{payable.length} คอร์ส</dd></div>
              <div className="flex justify-between border-t border-slate-200 pt-2 text-base"><dt className="font-semibold text-slate-900">ยอดรวม</dt><dd className="font-bold text-brand-700">{formatTHB(total)}</dd></div>
            </dl>
            <p className="mt-4 text-xs leading-relaxed text-slate-500">
              แต่ละคอร์สชำระแยกผ่าน PromptPay QR พร้อมเลขอ้างอิงของตัวเอง เพื่อให้ผู้ดูแลตรวจยอดและเปิดสิทธิ์ได้ทีละคอร์ส
            </p>
            {payable[0] && (
              <Link href={`/enroll/${payable[0].id}`} className="btn btn-primary mt-4 w-full">เริ่มชำระคอร์สแรก</Link>
            )}
            {!mine.loading && !mine.signedIn && (
              <p className="mt-3 text-center text-xs text-slate-500">ต้อง<Link href="/login" className="text-brand-700 hover:underline">เข้าสู่ระบบ</Link>ก่อนชำระเงิน</p>
            )}
          </aside>
        </div>
      )}
    </main>
  )
}
