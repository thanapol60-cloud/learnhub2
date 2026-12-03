import Link from 'next/link'

const ICONS: Record<string, string> = {
  cart: 'M3 4h2l2.4 11.2a1.5 1.5 0 0 0 1.5 1.2h8.6a1.5 1.5 0 0 0 1.5-1.1L21 8H6.2M9.5 20h.01M17.5 20h.01',
  book: 'M4 5a2 2 0 0 1 2-2h13v16H6a2 2 0 0 0-2 2zM4 21V5M9 7h6',
  receipt: 'M6 3h12v18l-3-2-3 2-3-2-3 2zM9 8h6M9 12h6',
  heart: 'M12 20.5s-7.5-4.6-7.5-10.3A4.2 4.2 0 0 1 12 7.6a4.2 4.2 0 0 1 7.5 2.6c0 5.7-7.5 10.3-7.5 10.3Z',
  award: 'M12 15a6 6 0 1 0 0-12 6 6 0 0 0 0 12zM8.5 14 7 21l5-3 5 3-1.5-7',
  lock: 'M6 11h12v10H6zM8 11V7a4 4 0 0 1 8 0v4',
}

/** กล่องสถานะว่างแบบต้นแบบ: กรอบเส้นประ ไอคอน ข้อความ และปุ่มเล็ก */
export function AcademyEmpty({ icon = 'cart', title, body, href, cta }: { icon?: string; title: string; body?: string; href: string; cta: string }) {
  return (
    <div className="flex flex-col items-center rounded-2xl border border-dashed border-slate-200 bg-white px-6 py-14 text-center">
      <svg viewBox="0 0 24 24" className="h-12 w-12 text-slate-500" fill="none" stroke="currentColor" strokeWidth={1.8} strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
        <path d={ICONS[icon] ?? ICONS.cart} />
      </svg>
      <p className="mt-4 text-slate-600">{title}</p>
      {body && <p className="mt-1 text-sm text-slate-500">{body}</p>}
      <Link href={href} className="btn btn-primary btn-sm mt-5">{cta}</Link>
    </div>
  )
}
