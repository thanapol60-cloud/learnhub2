'use client'

import Link from 'next/link'
import { usePathname } from 'next/navigation'
import { useEffect, useState } from 'react'

const SCOPE_ID = 'academy-scope'
const KEY = 'academy-theme'

/** สคริปต์ที่รันก่อนวาดหน้า เพื่อไม่ให้หน้ากระพริบจากสว่างเป็นมืด */
export const ACADEMY_THEME_SCRIPT = `try{if(localStorage.getItem('${KEY}')==='dark'){var e=document.getElementById('${SCOPE_ID}');e&&e.classList.replace('academy-light','academy-dark')}}catch(e){}`
export { SCOPE_ID as ACADEMY_SCOPE_ID }

/** ปุ่มสลับธีมเฉพาะ Academy (ค่าเริ่มต้นสว่างเหมือนต้นแบบ ไม่กระทบธีมของเว็บหลัก) */
export function AcademyThemeToggle({ className = '' }: { className?: string }) {
  const [dark, setDark] = useState(false)
  useEffect(() => {
    setDark(document.getElementById(SCOPE_ID)?.classList.contains('academy-dark') ?? false)
  }, [])
  const toggle = () => {
    const el = document.getElementById(SCOPE_ID)
    if (!el) return
    const next = !dark
    el.classList.remove(next ? 'academy-light' : 'academy-dark')
    el.classList.add(next ? 'academy-dark' : 'academy-light')
    try {
      localStorage.setItem(KEY, next ? 'dark' : 'light')
    } catch {}
    setDark(next)
  }
  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="สลับธีม"
      className={`inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 transition-colors hover:bg-slate-100 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {dark ? (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2v2M12 20v2M4.9 4.9l1.4 1.4M17.7 17.7l1.4 1.4M2 12h2M20 12h2M4.9 19.1l1.4-1.4M17.7 6.3l1.4-1.4" />
          </>
        ) : (
          <path d="M21 12.8A9 9 0 1 1 11.2 3a7 7 0 0 0 9.8 9.8Z" />
        )}
      </svg>
    </button>
  )
}

/** กระดิ่งแจ้งเตือน — ยังไม่มีระบบแจ้งเตือนจริง จึงแสดงสถานะว่าง */
export function NotificationBell() {
  const [open, setOpen] = useState(false)
  const pathname = usePathname()
  useEffect(() => setOpen(false), [pathname])
  return (
    <div className="relative">
      <button
        type="button"
        aria-label="การแจ้งเตือน"
        aria-expanded={open}
        onClick={() => setOpen((v) => !v)}
        className="inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100"
      >
        <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
          <path d="M6 8a6 6 0 1 1 12 0c0 7 3 9 3 9H3s3-2 3-9" />
          <path d="M10.3 21a1.9 1.9 0 0 0 3.4 0" />
        </svg>
      </button>
      {open && (
        <div className="absolute right-0 top-12 z-50 w-72 rounded-xl border border-slate-200 bg-white p-5 text-center shadow-raised">
          <p className="text-sm font-semibold text-slate-900">ยังไม่มีการแจ้งเตือน</p>
          <p className="mt-1 text-xs text-slate-500">การอนุมัติการชำระเงินและรอบเรียนใหม่จะแจ้งที่นี่</p>
        </div>
      )}
    </div>
  )
}

const BOTTOM_NAV = [
  { href: '/academy', label: 'หน้าแรก', d: 'M3 11.5 12 4l9 7.5V20a1 1 0 0 1-1 1h-5v-6H9v6H4a1 1 0 0 1-1-1z' },
  { href: '/academy/courses', label: 'Course', d: 'M4 5h16v11H4zM8 20h8M12 16v4' },
  { href: '/academy/store', label: 'Digital Shop', d: 'M5 8h14l-1 12H6zM9 8V6a3 3 0 0 1 6 0v2' },
  { href: '/academy/library', label: 'คลังของฉัน', d: 'M5 4h4v16H5zM10 4h4v16h-4zM15.5 4.5l3.8 1-3.9 15-3.8-1' },
  { href: '/dashboard', label: 'โปรไฟล์', d: 'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0' },
]

/** แถบเมนูล่างบนมือถือ เหมือนแอปของต้นแบบ */
export function AcademyBottomNav() {
  const pathname = usePathname()
  return (
    <nav className="fixed inset-x-0 bottom-0 z-40 border-t border-slate-200 bg-white/95 backdrop-blur md:hidden" aria-label="เมนูล่าง">
      <ul className="grid grid-cols-5">
        {BOTTOM_NAV.map((item) => {
          const active = item.href === '/academy' ? pathname === '/academy' : pathname.startsWith(item.href)
          return (
            <li key={item.href}>
              <Link href={item.href} className={`flex flex-col items-center gap-0.5 py-2 text-[0.68rem] ${active ? 'font-semibold text-brand-700' : 'text-slate-500'}`}>
                <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
                  <path d={item.d} />
                </svg>
                {item.label}
              </Link>
            </li>
          )
        })}
      </ul>
    </nav>
  )
}
