'use client'

import Link from 'next/link'
import { useSearchParams } from 'next/navigation'
import { Suspense } from 'react'
import { Breadcrumb } from '@/components/breadcrumb'
import { useMyEnrollments } from '@/lib/academy-client'
import { formatTHB, statusLabel, statusStyle } from '@/lib/enrollment-status'

// คำสั่งซื้อ = รายการลงทะเบียนพร้อมสถานะการชำระเงิน (ระบบใช้ CourseEnrollment เป็นใบสั่งซื้อ)
export default function OrdersPage() {
  return (
    <Suspense>
      <Orders />
    </Suspense>
  )
}

function Orders() {
  const mine = useMyEnrollments()
  const placed = useSearchParams().get('placed') === '1'

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumb items={[{ label: 'Academy', href: '/academy' }, { label: 'คำสั่งซื้อของฉัน' }]} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">คำสั่งซื้อของฉัน</h1>

      {placed && (
        <div className="mt-6 rounded-2xl border border-emerald-200 bg-emerald-50 p-5 text-emerald-800">
          <p className="font-semibold">สร้างคำสั่งซื้อเรียบร้อย</p>
          <p className="mt-1 text-sm">กด “ชำระเงิน” ที่แต่ละรายการเพื่อสแกน PromptPay QR — ผู้ดูแลตรวจสอบแล้วจะเปิดสิทธิ์เรียนให้</p>
        </div>
      )}

      <div className="mt-8">
        {mine.loading ? (
          <p className="text-slate-500">กำลังโหลด...</p>
        ) : !mine.signedIn ? (
          <div className="card p-12 text-center">
            <p className="text-lg font-semibold text-slate-900">เข้าสู่ระบบเพื่อดูคำสั่งซื้อ</p>
            <Link href="/login" className="btn btn-primary mt-5">เข้าสู่ระบบ</Link>
          </div>
        ) : mine.items.length === 0 ? (
          <div className="card p-12 text-center">
            <p className="text-lg font-semibold text-slate-900">ยังไม่มีคำสั่งซื้อ</p>
            <p className="mt-1 text-slate-500">คำสั่งซื้อคอร์สจะแสดงที่นี่พร้อมสถานะการชำระเงิน</p>
            <Link href="/academy/courses" className="btn btn-primary mt-5">เลือกคอร์ส</Link>
          </div>
        ) : (
          <div className="card overflow-x-auto">
            <table className="w-full min-w-[42rem] text-left text-sm">
              <thead className="border-b border-slate-200 text-xs uppercase tracking-wide text-slate-500">
                <tr>
                  <th className="px-5 py-3 font-semibold">เลขอ้างอิง</th>
                  <th className="px-5 py-3 font-semibold">คอร์ส</th>
                  <th className="px-5 py-3 font-semibold">วันที่สั่ง</th>
                  <th className="px-5 py-3 text-right font-semibold">ยอดชำระ</th>
                  <th className="px-5 py-3 font-semibold">สถานะ</th>
                  <th className="px-5 py-3" />
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200">
                {mine.items.map((e) => (
                  <tr key={e.id}>
                    <td className="px-5 py-4 font-mono text-xs text-slate-600">{e.paymentRef ?? '—'}</td>
                    <td className="px-5 py-4 font-medium text-slate-900">{e.course.title}</td>
                    <td className="px-5 py-4 text-slate-600">
                      {new Date(e.enrolledAt).toLocaleDateString('th-TH', { day: 'numeric', month: 'short', year: '2-digit' })}
                    </td>
                    <td className="px-5 py-4 text-right font-semibold text-slate-900">{e.amount > 0 ? formatTHB(e.amount) : 'ฟรี'}</td>
                    <td className="px-5 py-4">
                      <span className={`rounded-full px-2.5 py-1 text-xs font-semibold ring-1 ${statusStyle(e.status)}`}>{statusLabel(e.status)}</span>
                    </td>
                    <td className="px-5 py-4 text-right">
                      {e.status === 'active' ? (
                        <Link href={`/courses/${e.courseId}`} className="font-medium text-brand-700 hover:underline">เข้าเรียน</Link>
                      ) : e.status === 'awaiting_payment' ? (
                        <Link href={`/enroll/${e.courseId}`} className="font-medium text-brand-700 hover:underline">ชำระเงิน</Link>
                      ) : (
                        <Link href={`/enroll/${e.courseId}`} className="text-slate-500 hover:underline">รายละเอียด</Link>
                      )}
                    </td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </main>
  )
}
