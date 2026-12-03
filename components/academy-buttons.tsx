'use client'

import Link from 'next/link'
import { useState } from 'react'
import { useLocalList } from '@/lib/academy-local'

export function HeartIcon({ filled, className = 'h-5 w-5' }: { filled?: boolean; className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill={filled ? 'currentColor' : 'none'} stroke="currentColor" strokeWidth={1.8} strokeLinejoin="round">
      <path d="M12 20.5s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.6c0 5.7-7.5 10.3-7.5 10.3Z" />
    </svg>
  )
}

export function CartIcon({ className = 'h-5 w-5' }: { className?: string }) {
  return (
    <svg viewBox="0 0 24 24" className={className} fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round">
      <path d="M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6.2" />
      <circle cx="9.5" cy="20" r="1.2" />
      <circle cx="17.5" cy="20" r="1.2" />
    </svg>
  )
}

/** ปุ่มหัวใจบนการ์ด — อยู่ในลิงก์การ์ด จึงต้องกันไม่ให้คลิกแล้วเปิดหน้าคอร์ส */
export function FavoriteButton({ courseId, className = '' }: { courseId: string; className?: string }) {
  const favs = useLocalList('academy-favs')
  const on = favs.has(courseId)
  return (
    <button
      type="button"
      aria-label={on ? 'นำออกจากรายการโปรด' : 'เพิ่มในรายการโปรด'}
      aria-pressed={on}
      onClick={(e) => {
        e.preventDefault()
        e.stopPropagation()
        favs.toggle(courseId)
      }}
      className={`inline-flex h-8 w-8 items-center justify-center rounded-full transition hover:bg-slate-100 ${on ? 'text-rose-500' : 'text-slate-400 hover:text-rose-500'} ${className}`}
    >
      <HeartIcon filled={on} className="h-[1.1rem] w-[1.1rem]" />
    </button>
  )
}

/** เพิ่มลงตะกร้าแล้วอยู่หน้าเดิม: ปุ่มเปลี่ยนเป็น "อยู่ในตะกร้า" และมีแจ้งเตือนสั้น ๆ (แบบต้นแบบ) */
export function AddToCartButton({ courseId, free }: { courseId: string; free: boolean }) {
  const cart = useLocalList('academy-cart')
  const [toast, setToast] = useState(false)
  if (free) return null
  const inCart = cart.ready && cart.has(courseId)
  return (
    <>
      {inCart ? (
        <button type="button" disabled className="btn btn-secondary w-full !cursor-default !opacity-100">
          <svg viewBox="0 0 24 24" className="h-[1.1rem] w-[1.1rem]" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d="m5 12.5 4.5 4.5L19 7.5" /></svg>
          อยู่ในตะกร้า
        </button>
      ) : (
        <button
          type="button"
          onClick={() => {
            cart.add(courseId)
            setToast(true)
            setTimeout(() => setToast(false), 2500)
          }}
          className="btn btn-secondary w-full"
        >
          <CartIcon className="h-[1.1rem] w-[1.1rem]" />
          เพิ่มลงตะกร้า
        </button>
      )}
      {toast && (
        <div role="status" className="fixed left-1/2 top-20 z-50 flex -translate-x-1/2 items-center gap-3 rounded-xl border border-emerald-200 bg-emerald-50 px-5 py-3 text-sm font-medium text-emerald-800 shadow-raised">
          เพิ่มลงตะกร้าแล้ว
          <Link href="/academy/cart" className="font-semibold underline">ดูตะกร้า</Link>
        </div>
      )}
    </>
  )
}

export function FavoriteToggleWide({ courseId }: { courseId: string }) {
  const favs = useLocalList('academy-favs')
  const on = favs.has(courseId)
  return (
    <button type="button" onClick={() => favs.toggle(courseId)} className={`btn btn-ghost btn-sm ${on ? 'text-rose-500' : ''}`} aria-pressed={on}>
      <HeartIcon filled={on} className="h-4 w-4" />
      {on ? 'อยู่ในรายการโปรด' : 'เพิ่มในรายการโปรด'}
    </button>
  )
}

/** ปุ่มแชร์: ใช้เมนูแชร์ของเครื่องถ้ามี ไม่งั้นคัดลอกลิงก์ */
export function ShareButton({ title }: { title: string }) {
  const [copied, setCopied] = useState(false)
  const share = async () => {
    const url = window.location.href
    try {
      if (navigator.share) {
        await navigator.share({ title, url })
        return
      }
      await navigator.clipboard.writeText(url)
      setCopied(true)
      setTimeout(() => setCopied(false), 2000)
    } catch {
      // ผู้ใช้ยกเลิกการแชร์
    }
  }
  return (
    <button type="button" onClick={share} className="btn btn-secondary btn-sm">
      <svg viewBox="0 0 24 24" className="h-4 w-4" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <circle cx="18" cy="5" r="3" /><circle cx="6" cy="12" r="3" /><circle cx="18" cy="19" r="3" />
        <path d="m8.6 13.5 6.8 4M15.4 6.5l-6.8 4" />
      </svg>
      {copied ? 'คัดลอกลิงก์แล้ว' : 'แชร์'}
    </button>
  )
}

/** ข้อความยาวที่ย่อไว้ก่อน กด "แสดงรายละเอียดเพิ่มเติม" เพื่อขยาย */
export function Collapsible({ children }: { children: React.ReactNode }) {
  const [open, setOpen] = useState(false)
  return (
    <div>
      <div className={`relative overflow-hidden ${open ? '' : 'max-h-72'}`}>
        {children}
        {!open && <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-slate-50 to-transparent" />}
      </div>
      <button type="button" onClick={() => setOpen((v) => !v)} className="mt-3 text-sm font-semibold text-brand-700 hover:underline">
        {open ? 'ย่อรายละเอียด' : 'แสดงรายละเอียดเพิ่มเติม'}
      </button>
    </div>
  )
}
