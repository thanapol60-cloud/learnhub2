import Link from 'next/link'

export interface Crumb {
  label: string
  href?: string
}

// เส้นทางหน้า เช่น หน้าแรก › บทความ › ชื่อบทความ — รายการสุดท้ายคือหน้าปัจจุบัน ไม่เป็นลิงก์
export function Breadcrumb({ items }: { items: Crumb[] }) {
  const all: Crumb[] = [{ label: 'หน้าแรก', href: '/' }, ...items]
  return (
    <nav aria-label="breadcrumb" className="text-sm text-slate-500">
      <ol className="flex flex-wrap items-center gap-1.5">
        {all.map((item, i) => {
          const last = i === all.length - 1
          return (
            <li key={`${item.label}-${i}`} className="flex items-center gap-1.5">
              {item.href && !last ? (
                <Link href={item.href} className="transition-colors hover:text-brand-800">
                  {item.label}
                </Link>
              ) : (
                <span aria-current={last ? 'page' : undefined} className={last ? 'line-clamp-1 text-slate-700' : ''}>
                  {item.label}
                </span>
              )}
              {!last && <span aria-hidden="true" className="text-slate-400">›</span>}
            </li>
          )
        })}
      </ol>
    </nav>
  )
}

// ส่วนหัวของหน้าเนื้อหา: breadcrumb + หัวเรื่อง + คำอธิบาย
export function PageIntro({
  crumbs,
  eyebrow,
  title,
  description,
}: {
  crumbs: Crumb[]
  eyebrow?: string
  title: string
  description?: string
}) {
  return (
    <section className="hero-grid border-b border-slate-200">
      <div className="container-page py-10 sm:py-14">
        <Breadcrumb items={crumbs} />
        {eyebrow && <p className="eyebrow mt-6">{eyebrow}</p>}
        <h1 className="mt-2 text-3xl font-semibold tracking-tight text-slate-900 sm:text-4xl">{title}</h1>
        {description && <p className="mt-3 max-w-2xl text-base leading-relaxed text-slate-600">{description}</p>}
      </div>
    </section>
  )
}
