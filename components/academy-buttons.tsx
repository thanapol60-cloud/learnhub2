'use client'

import Link from 'next/link'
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
      className={`inline-flex h-9 w-9 items-center justify-center rounded-full bg-black/35 text-white backdrop-blur transition hover:bg-black/55 ${on ? '!text-rose-400' : ''} ${className}`}
    >
      <HeartIcon filled={on} className="h-[1.1rem] w-[1.1rem]" />
    </button>
  )
}

export function AddToCartButton({ courseId, free }: { courseId: string; free: boolean }) {
  const cart = useLocalList('academy-cart')
  if (free) return null
  if (cart.ready && cart.has(courseId)) {
    return (
      <Link href="/academy/cart" className="btn btn-secondary w-full">
        อยู่ในตะกร้าแล้ว · ไปที่ตะกร้า
      </Link>
    )
  }
  return (
    <button type="button" onClick={() => cart.add(courseId)} className="btn btn-secondary w-full">
      <CartIcon className="h-[1.1rem] w-[1.1rem]" />
      เพิ่มลงตะกร้า
    </button>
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
