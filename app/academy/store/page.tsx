import type { Metadata } from 'next'
import Link from 'next/link'
import { Breadcrumb } from '@/components/breadcrumb'
import { ProductCard } from '@/components/academy-product-card'
import { DIGITAL_PRODUCTS, PRODUCT_TYPE_LABEL, ProductType } from '@/lib/academy-products'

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


export default function StorePage({ searchParams }: { searchParams: { type?: string } }) {
  const type = FILTERS.some((f) => f.key === searchParams.type) ? (searchParams.type as 'all' | ProductType) : 'all'
  const products = DIGITAL_PRODUCTS.filter((p) => type === 'all' || p.type === type)

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumb items={[{ label: 'Academy', href: '/academy' }, { label: 'Digital Shop' }]} />
      <h1 className="mt-4 text-3xl font-bold tracking-tight text-slate-900 sm:text-4xl">Digital Shop</h1>
      <p className="mt-1 text-slate-500">ebook และชุด prompt พร้อมใช้งาน</p>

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

      <div className="mt-8 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-3">
        {products.map((p) => <ProductCard key={p.id} product={p} />)}
      </div>
      <p className="mt-8 text-xs text-slate-500">สินค้าในหน้านี้เป็นข้อมูลตัวอย่างสำหรับงานนำเสนอ</p>
    </main>
  )
}
