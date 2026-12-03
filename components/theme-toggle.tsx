'use client'

import { useEffect, useState } from 'react'

// สลับโหมดมืด/สว่าง แล้วจำค่าที่เลือกไว้ในเบราว์เซอร์
// โหมดถูกตั้งตั้งแต่ก่อนหน้าเว็บแสดงผลด้วยสคริปต์ใน app/layout.tsx จึงไม่กะพริบ
export function ThemeToggle({ className = '' }: { className?: string }) {
  const [light, setLight] = useState(false)

  useEffect(() => {
    setLight(document.documentElement.classList.contains('light'))
  }, [])

  const toggle = () => {
    const next = !light
    document.documentElement.classList.toggle('light', next)
    try {
      localStorage.setItem('theme', next ? 'light' : 'dark')
    } catch {
      // โหมดส่วนตัวบางเบราว์เซอร์เขียน localStorage ไม่ได้ — สลับได้แต่ไม่จำ
    }
    setLight(next)
  }

  return (
    <button
      type="button"
      onClick={toggle}
      aria-label="สลับโหมดสว่างและมืด"
      title={light ? 'เปลี่ยนเป็นโหมดมืด' : 'เปลี่ยนเป็นโหมดสว่าง'}
      className={`inline-flex h-10 w-10 items-center justify-center rounded-lg border border-slate-200 text-slate-700 transition-colors hover:bg-slate-100 ${className}`}
    >
      <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        {light ? (
          <path d="M20 14.5A8 8 0 0 1 9.5 4a8 8 0 1 0 10.5 10.5Z" />
        ) : (
          <>
            <circle cx="12" cy="12" r="4" />
            <path d="M12 2.5v2M12 19.5v2M4.6 4.6 6 6M18 18l1.4 1.4M2.5 12h2M19.5 12h2M4.6 19.4 6 18M18 6l1.4-1.4" />
          </>
        )}
      </svg>
    </button>
  )
}
