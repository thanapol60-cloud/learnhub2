'use client'

import Link from 'next/link'
import { usePathname, useRouter } from 'next/navigation'
import { FormEvent, useEffect, useRef, useState } from 'react'
import { BrandMark } from './brand-mark'
import { AcademyThemeToggle, NotificationBell } from './academy-chrome'
import { CartIcon } from './academy-buttons'
import { useLocalList } from '@/lib/academy-local'

interface SessionUser {
  id: string
  name: string
  role: 'user' | 'admin'
}

// เมนูของแพลตฟอร์มเรียน แยกจากเมนูเว็บทีมวิทยากร
const NAV = [
  { href: '/academy/courses', label: 'คอร์สเรียน' },
  { href: '/academy/store', label: 'Digital Shop' },
  { href: '/academy/schedule', label: 'ตารางเรียน' },
  { href: '/assessment', label: 'วัดระดับ' },
  { href: '/', label: 'เกี่ยวกับเรา' },
]

const ACCOUNT_LINKS = [
  { href: '/academy/library', label: 'คลังของฉัน' },
  { href: '/academy/orders', label: 'คำสั่งซื้อของฉัน' },
  { href: '/dashboard', label: 'ความก้าวหน้าการเรียน' },
  { href: '/writing', label: 'ฝึกเขียนกับ AI' },
]

export function AcademyHeader() {
  const pathname = usePathname()
  const router = useRouter()
  const cart = useLocalList('academy-cart')
  const [user, setUser] = useState<SessionUser | null>(null)
  const [checked, setChecked] = useState(false)
  const [menu, setMenu] = useState(false)
  const [mobile, setMobile] = useState(false)
  const [q, setQ] = useState('')
  const menuRef = useRef<HTMLDivElement>(null)

  useEffect(() => {
    let active = true
    fetch('/api/auth/me')
      .then((r) => (r.ok ? r.json() : null))
      .then((d) => active && setUser(d?.user ?? null))
      .catch(() => {})
      .finally(() => active && setChecked(true))
    return () => {
      active = false
    }
  }, [pathname])

  useEffect(() => {
    setMenu(false)
    setMobile(false)
  }, [pathname])

  useEffect(() => {
    if (!menu) return
    const close = (e: MouseEvent) => {
      if (menuRef.current && !menuRef.current.contains(e.target as Node)) setMenu(false)
    }
    document.addEventListener('mousedown', close)
    return () => document.removeEventListener('mousedown', close)
  }, [menu])

  const search = (e: FormEvent) => {
    e.preventDefault()
    const term = q.trim()
    router.push(term ? `/academy/courses?q=${encodeURIComponent(term)}` : '/academy/courses')
  }

  const logout = async () => {
    await fetch('/api/auth/logout', { method: 'POST' })
    setUser(null)
    setMenu(false)
    router.push('/academy')
    router.refresh()
  }

  const isActive = (href: string) => (href === '/' ? false : pathname.startsWith(href))

  return (
    <header className="sticky top-0 z-40 border-b border-slate-200 bg-slate-50/80 backdrop-blur-md">
      <div className="mx-auto flex h-16 max-w-6xl items-center gap-4 px-4 sm:px-6">
        <Link href="/academy" className="flex shrink-0 items-center gap-2.5">
          <BrandMark className="h-10 w-10 rounded-xl !bg-brand-600 !text-brand-950" />
          <span className="whitespace-nowrap text-lg font-bold tracking-tight text-slate-900">
            LearnHub <span className="text-brand-700">Academy</span>
          </span>
        </Link>

        <nav className="ml-2 hidden items-center gap-0.5 lg:flex">
          {NAV.map((item) => (
            <Link
              key={item.href}
              href={item.href}
              className={`whitespace-nowrap rounded-lg px-3 py-2 text-[0.92rem] font-medium transition-colors ${
                isActive(item.href) ? 'bg-brand-50 text-brand-700' : 'text-slate-700 hover:bg-slate-100 hover:text-slate-900'
              }`}
            >
              {item.label}
            </Link>
          ))}
        </nav>

        <form onSubmit={search} className="ml-auto hidden min-w-0 max-w-xs flex-1 xl:block" role="search">
          <label className="relative block">
            <span className="sr-only">ค้นหาคอร์ส</span>
            <svg viewBox="0 0 24 24" className="pointer-events-none absolute left-3 top-1/2 h-4 w-4 -translate-y-1/2 text-slate-400" fill="none" stroke="currentColor" strokeWidth={2} strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
            <input
              value={q}
              onChange={(e) => setQ(e.target.value)}
              placeholder="ค้นหาคอร์ส..."
              className="w-full rounded-full border border-slate-200 bg-white py-2 pl-9 pr-4 text-sm text-slate-900 placeholder:text-slate-400 focus:border-brand-500 focus:outline-none"
            />
          </label>
        </form>

        <div className="ml-auto flex shrink-0 items-center gap-1.5 xl:ml-0">
          <Link href="/academy/courses" aria-label="ค้นหาคอร์ส" className="hidden h-10 w-10 sm:inline-flex items-center justify-center rounded-full text-slate-700 hover:bg-slate-100 xl:hidden">
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
              <circle cx="11" cy="11" r="7" />
              <path d="m20 20-3.5-3.5" />
            </svg>
          </Link>
          <Link href="/academy/cart" aria-label="ตะกร้าสินค้า" className="relative inline-flex h-10 w-10 items-center justify-center rounded-full text-slate-700 hover:bg-slate-100">
            <CartIcon />
            {cart.ids.length > 0 && (
              <span className="absolute -right-0.5 -top-0.5 flex h-5 min-w-5 items-center justify-center rounded-full bg-brand-600 px-1 text-[0.7rem] font-bold text-brand-950">
                {cart.ids.length}
              </span>
            )}
          </Link>
          <div className="hidden sm:block"><NotificationBell /></div>
          <AcademyThemeToggle className="hidden sm:inline-flex" />

          {checked &&
            (user ? (
              <div className="relative" ref={menuRef}>
                <button
                  type="button"
                  onClick={() => setMenu((v) => !v)}
                  aria-expanded={menu}
                  aria-label="เมนูบัญชี"
                  className="ml-1 flex h-10 w-10 items-center justify-center rounded-full bg-brand-600 text-sm font-bold text-brand-950"
                >
                  {user.name.trim().charAt(0).toUpperCase() || 'U'}
                </button>
                {menu && (
                  <div className="absolute right-0 top-12 w-60 overflow-hidden rounded-xl border border-slate-200 bg-white py-2 shadow-raised">
                    <p className="truncate px-4 pb-2 text-sm font-semibold text-slate-900">{user.name}</p>
                    <div className="border-t border-slate-200 pt-1">
                      {ACCOUNT_LINKS.map((l) => (
                        <Link key={l.href} href={l.href} className="block px-4 py-2 text-sm text-slate-700 hover:bg-slate-100">
                          {l.label}
                        </Link>
                      ))}
                      {user.role === 'admin' && (
                        <Link href="/admin/dashboard" className="block px-4 py-2 text-sm font-medium text-brand-700 hover:bg-slate-100">
                          ระบบหลังบ้าน (ผู้ดูแล)
                        </Link>
                      )}
                    </div>
                    <button onClick={logout} className="mt-1 block w-full border-t border-slate-200 px-4 pt-2.5 text-left text-sm text-slate-500 hover:text-slate-900">
                      ออกจากระบบ
                    </button>
                  </div>
                )}
              </div>
            ) : (
              <Link href="/login" className="btn btn-primary btn-sm ml-1 hidden sm:inline-flex">เข้าสู่ระบบ</Link>
            ))}

          <button
            onClick={() => setMobile((v) => !v)}
            aria-label="เปิดเมนู"
            aria-expanded={mobile}
            className="inline-flex h-10 w-10 items-center justify-center rounded-md text-slate-700 hover:bg-slate-100 lg:hidden"
          >
            <svg viewBox="0 0 24 24" className="h-5 w-5" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round">
              {mobile ? <path d="M6 6l12 12M18 6 6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
            </svg>
          </button>
        </div>
      </div>

      {mobile && (
        <div className="border-t border-slate-200 bg-white lg:hidden">
          <div className="mx-auto max-w-6xl space-y-1 px-4 py-3 sm:px-6">
            <form onSubmit={search} className="pb-2">
              <input
                value={q}
                onChange={(e) => setQ(e.target.value)}
                placeholder="ค้นหาคอร์ส..."
                className="w-full rounded-full border border-slate-200 bg-white px-4 py-2 text-sm text-slate-900"
              />
            </form>
            {NAV.map((item) => (
              <Link key={item.href} href={item.href} className="block rounded-lg px-3 py-2 text-slate-700 hover:bg-slate-100">
                {item.label}
              </Link>
            ))}
            <div className="flex items-center justify-between border-t border-slate-200 pt-3 sm:hidden">
              {checked && !user ? (
                <Link href="/login" className="btn btn-primary btn-sm">เข้าสู่ระบบ</Link>
              ) : (
                <span />
              )}
              <AcademyThemeToggle />
            </div>
          </div>
        </div>
      )}
    </header>
  )
}
