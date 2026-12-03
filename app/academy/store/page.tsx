import type { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumb } from '@/components/breadcrumb'
import { TopicIcon } from '@/components/icons'
import { DIGITAL_PRODUCTS, PRODUCT_TYPE_LABEL, ProductType } from '@/lib/academy-products'
import { formatTHB } from '@/lib/enrollment-status'

export const metadata: Metadata = {
  title: 'Digital Shop — LearnHub Academy',
  description: 'eBook ชุด prompt และชุดโค้ดพร้อมใช้งาน',
}

const FILTERS: { key: 'all' | ProductType; label: string }[] = [
  { key: 'all', label: 'ทั้งหมด' },
  { key: 'ebook', label: 'eBook' },
  { key: 'prompt', label: 'Prompt' },
  { key: 'code', label: 'ชุดโค้ด' },
]

const TONE: Record<ProductType, string> = {
  ebook: 'linear-gradient(135deg,#f5843a,#b4470c)',
  prompt: 'linear-gradient(135deg,#7c6cf0,#4338ca)',
  code: 'linear-gradient(135deg,#14b8a6,#0f766e)',
}

export default function StorePage({ searchParams }: { searchParams: { type?: string } }) {
  const type = FILTERS.some((f) => f.key === searchParams.type) ? (searchParams.type as 'all' | ProductType) : 'all'
  const products = DIGITAL_PRODUCTS.filter((p) => type === 'all' || p.type === type)

  return (
    <main className="container-page py-10">
      <Breadcrumb items={[{ label: 'Academy', href: '/academy' }, { label: 'Digital Shop' }]} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Digital Shop</h1>
      <p className="mt-1 text-slate-500">eBook ชุด prompt และชุดโค้ด พร้อมใช้งาน</p>

      <nav className="mt-6 flex gap-2 overflow-x-auto" aria-label="ประเภทสินค้า">
        {FILTERS.map((f) => (
          <Link
            key={f.key}
            href={f.key === 'all' ? '/academy/store' : `/academy/store?type=${f.key}`}
            className={`shrink-0 rounded-full border px-4 py-2 text-sm font-medium ${
              type === f.key ? 'border-brand-600 bg-brand-600 text-brand-950' : 'border-slate-200 bg-white text-slate-700 hover:border-brand-500'
            }`}
          >
            {f.label}
          </Link>
        ))}
      </nav>

      <ul className="mt-8 grid gap-6 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4">
        {products.map((p) => (
          <li key={p.id} className="card flex flex-col overflow-hidden">
            <div className="relative flex aspect-[4/3] items-center justify-center text-white" style={{ background: TONE[p.type] }}>
              <TopicIcon name={p.icon} className="h-20 w-20 opacity-90" />
              <span className="absolute left-3 top-3 rounded-full bg-white/20 px-2.5 py-0.5 text-xs font-semibold backdrop-blur">{PRODUCT_TYPE_LABEL[p.type]}</span>
              {p.price === 0 && <span className="absolute right-3 top-3 rounded bg-emerald-500 px-1.5 py-0.5 text-xs font-bold">ฟรี</span>}
            </div>
            <div className="flex flex-1 flex-col p-4">
              <h2 className="font-semibold leading-snug text-slate-900">{p.title}</h2>
              <p className="mt-1 line-clamp-3 text-sm text-slate-500">{p.summary}</p>
              <p className="mt-3 text-xs text-slate-500">{p.pages}</p>
              <div className="mt-auto flex items-center justify-between pt-4">
                <span className="text-lg font-bold text-brand-700">{p.price ? formatTHB(p.price) : 'ฟรี'}</span>
                <Link href={`/contact?course=${encodeURIComponent(p.title)}`} className="btn btn-secondary btn-sm">
                  {p.price ? 'สั่งซื้อ' : 'ขอรับ'}
                </Link>
              </div>
            </div>
          </li>
        ))}
      </ul>
      <p className="mt-8 text-xs text-slate-500">สินค้าในหน้านี้เป็นข้อมูลตัวอย่างสำหรับงานนำเสนอ — คำสั่งซื้อส่งถึงทีมงานผ่านแบบฟอร์มติดต่อ</p>
    </main>
  )
}
