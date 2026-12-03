'use client'

import Link from 'next/link'
import { useRouter } from 'next/navigation'
import { useState } from 'react'
import { Breadcrumb } from '@/components/breadcrumb'
import { CourseCover, subjectName } from '@/components/academy-course-card'
import { useLocalList } from '@/lib/academy-local'
import { useAcademyCourses, useMyEnrollments } from '@/lib/academy-client'
import { formatTHB } from '@/lib/enrollment-status'

/**
 * ยืนยันคำสั่งซื้อ: สร้างการลงทะเบียน (สถานะรอชำระ) ให้ทุกคอร์สในตะกร้า แล้วพาไปหน้าคำสั่งซื้อ
 * การจ่ายเงินแต่ละรายการยังเป็น PromptPay QR พร้อมเลขอ้างอิงของตัวเอง เพื่อให้ผู้ดูแลตรวจทีละรายการได้
 */
export default function CheckoutPage() {
  const router = useRouter()
  const cart = useLocalList('academy-cart')
  const courses = useAcademyCourses()
  const mine = useMyEnrollments()
  const [busy, setBusy] = useState(false)
  const [error, setError] = useState('')

  const enrolled = new Set(mine.items.map((e) => e.courseId))
  const items = (courses ?? []).filter((c) => cart.ids.includes(c.id) && !enrolled.has(c.id))
  const total = items.reduce((s, c) => s + c.price, 0)

  const confirm = async () => {
    setBusy(true)
    setError('')
    try {
      for (const c of items) {
        const res = await fetch('/api/enrollments', {
          method: 'POST',
          headers: { 'Content-Type': 'application/json' },
          body: JSON.stringify({ courseId: c.id }),
        })
        if (!res.ok) throw new Error((await res.json().catch(() => ({}))).error ?? 'สร้างคำสั่งซื้อไม่สำเร็จ')
        cart.remove(c.id)
      }
      router.push('/academy/orders?placed=1')
    } catch (e) {
      setError(e instanceof Error ? e.message : 'สร้างคำสั่งซื้อไม่สำเร็จ')
      setBusy(false)
    }
  }

  const loading = !cart.ready || courses === null || mine.loading

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumb items={[{ label: 'Academy', href: '/academy' }, { label: 'ตะกร้าสินค้า', href: '/academy/cart' }, { label: 'ชำระเงิน' }]} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">ชำระเงิน</h1>

      {loading ? (
        <p className="mt-8 text-slate-500">กำลังโหลด...</p>
      ) : !mine.signedIn ? (
        <div className="card mt-8 p-12 text-center">
          <p className="text-lg font-semibold text-slate-900">เข้าสู่ระบบก่อนชำระเงิน</p>
          <p className="mt-1 text-slate-500">คำสั่งซื้อและสิทธิ์เรียนจะผูกกับบัญชีของคุณ</p>
          <Link href="/login" className="btn btn-primary mt-5">เข้าสู่ระบบ</Link>
        </div>
      ) : items.length === 0 ? (
        <div className="card mt-8 p-12 text-center">
          <p className="text-lg font-semibold text-slate-900">ตะกร้าว่างเปล่า</p>
          <Link href="/academy/courses" className="btn btn-primary mt-5">เลือกคอร์ส</Link>
        </div>
      ) : (
        <div className="mt-8 grid gap-8 lg:grid-cols-[1fr_22rem]">
          <section>
            <h2 className="font-bold text-slate-900">รายการสั่งซื้อ ({items.length})</h2>
            <ul className="mt-4 divide-y divide-slate-200 rounded-2xl border border-slate-200 bg-white">
              {items.map((c) => (
                <li key={c.id} className="flex items-center gap-4 p-4">
                  <div className="w-28 shrink-0 overflow-hidden rounded-lg"><CourseCover course={c} /></div>
                  <div className="min-w-0 flex-1">
                    <p className="line-clamp-2 font-semibold text-slate-900">{c.title}</p>
                    <p className="text-sm text-slate-500">คอร์สออนไลน์ · {subjectName(c.subject)}</p>
                  </div>
                  <p className="font-bold text-slate-900">{formatTHB(c.price)}</p>
                </li>
              ))}
            </ul>

            <h2 className="mt-8 font-bold text-slate-900">วิธีชำระเงิน</h2>
            <div className="mt-4 flex items-center gap-4 rounded-2xl border-2 border-brand-600 bg-white p-4" role="radio" aria-checked="true">
              <span className="flex h-11 w-11 items-center justify-center rounded-lg bg-[#113566] text-xs font-bold text-white">QR</span>
              <div>
                <p className="font-semibold text-slate-900">PromptPay QR</p>
                <p className="text-sm text-slate-500">สแกนจ่ายผ่านแอปธนาคาร ผู้ดูแลตรวจสอบแล้วเปิดสิทธิ์เรียนให้</p>
              </div>
            </div>
          </section>

          <aside className="h-fit rounded-2xl border border-slate-200 bg-white p-5 lg:sticky lg:top-24">
            <h2 className="font-bold text-slate-900">สรุปคำสั่งซื้อ</h2>
            <dl className="mt-4 space-y-2 text-sm">
              <div className="flex justify-between"><dt className="text-slate-500">ราคาสินค้า</dt><dd className="text-slate-900">{formatTHB(total)}</dd></div>
              <div className="flex justify-between"><dt className="text-slate-500">ส่วนลด</dt><dd className="text-slate-900">{formatTHB(0)}</dd></div>
              <div className="flex justify-between border-t border-slate-200 pt-3 text-base"><dt className="font-semibold text-slate-900">ยอดชำระ</dt><dd className="text-xl font-bold text-brand-700">{formatTHB(total)}</dd></div>
            </dl>
            {error && <p className="mt-4 rounded-lg bg-red-50 p-3 text-sm text-red-700">{error}</p>}
            <button onClick={confirm} disabled={busy} className="btn btn-primary mt-5 w-full">
              {busy ? 'กำลังสร้างคำสั่งซื้อ...' : 'ยืนยันคำสั่งซื้อ'}
            </button>
            <p className="mt-3 text-xs leading-relaxed text-slate-500">
              ระบบจะออกเลขอ้างอิงให้แต่ละคอร์ส แล้วพาไปหน้าคำสั่งซื้อเพื่อสแกนจ่ายทีละรายการ
            </p>
          </aside>
        </div>
      )}
    </main>
  )
}
