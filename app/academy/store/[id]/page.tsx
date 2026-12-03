import type { Metadata } from 'next'
import Link from 'next/link'
import { notFound } from 'next/navigation'
import { Breadcrumb } from '@/components/breadcrumb'
import { ShareButton } from '@/components/academy-buttons'
import { ProductCard, ProductCover, ProductPrice } from '@/components/academy-product-card'
import { DIGITAL_PRODUCTS, PRODUCT_TYPE_LABEL, findProduct } from '@/lib/academy-products'

export function generateMetadata({ params }: { params: { id: string } }): Metadata {
  const product = findProduct(params.id)
  return { title: product ? `${product.title} — Digital Shop` : 'ไม่พบสินค้า' }
}

export default function ProductPage({ params }: { params: { id: string } }) {
  const product = findProduct(params.id)
  if (!product) notFound()
  const others = DIGITAL_PRODUCTS.filter((p) => p.id !== product.id).sort((a, b) => Number(b.type === product.type) - Number(a.type === product.type)).slice(0, 4)

  return (
    <main className="mx-auto max-w-6xl px-4 py-8 sm:px-6">
      <Breadcrumb items={[{ label: 'Academy', href: '/academy' }, { label: 'Digital Shop', href: '/academy/store' }, { label: product.title }]} />

      <div className="mt-6 grid gap-10 lg:grid-cols-[1fr_22rem]">
        <div className="min-w-0">
          <span className="rounded-md bg-band px-2 py-1 text-[11px] font-semibold text-slate-700">{PRODUCT_TYPE_LABEL[product.type]}</span>
          <h1 className="mt-4 text-3xl font-bold leading-tight tracking-tight text-slate-900 sm:text-4xl">{product.title}</h1>
          <p className="mt-3 text-lg text-slate-600">{product.summary}</p>
          <p className="mt-4 text-sm text-slate-600">โดย <span className="font-semibold text-slate-900">ทีมวิทยากร LearnHub</span></p>
          <div className="mt-3 flex flex-wrap items-center gap-x-4 gap-y-2 text-sm text-slate-500">
            <span>{product.pages}</span>
            <span>{product.views.toLocaleString('th-TH')} เข้าชม</span>
            <span>ยังไม่มีรีวิว</span>
          </div>
          <div className="mt-4"><ShareButton title={product.title} /></div>

          <div className="mt-8 lg:hidden"><ProductCover product={product} large /></div>

          <section className="mt-10">
            <h2 className="text-lg font-bold text-slate-900">รีวิวจากผู้เรียน</h2>
            <div className="mt-3 rounded-xl border border-dashed border-slate-300 p-10 text-center">
              <p className="font-semibold text-slate-900">ยังไม่มีรีวิว</p>
              <p className="mt-1 text-sm text-slate-500">รับสินค้านี้แล้วจึงจะเขียนรีวิวได้</p>
            </div>
          </section>
        </div>

        <aside className="lg:sticky lg:top-24 lg:self-start">
          <div className="overflow-hidden rounded-2xl border border-slate-200 bg-white">
            <div className="hidden lg:block"><ProductCover product={product} /></div>
            <div className="space-y-3 p-5">
              <ProductPrice product={product} className="text-2xl" />
              <Link href={`/contact?course=${encodeURIComponent(product.title)}`} className="btn btn-primary w-full">
                {product.price ? 'สั่งซื้อ' : 'รับฟรี'}
              </Link>
              <p className="text-center text-xs text-slate-500">ทีมงานส่งไฟล์ให้ทางอีเมลหลังยืนยันคำขอ</p>
            </div>
          </div>
        </aside>
      </div>

      <section className="mt-14 border-t border-slate-200 pt-10">
        <h2 className="text-2xl font-bold tracking-tight text-slate-900">สินค้าอื่นที่น่าสนใจ</h2>
        <div className="mt-6 grid grid-cols-1 gap-4 sm:grid-cols-2 lg:grid-cols-4">
          {others.map((p) => <ProductCard key={p.id} product={p} />)}
        </div>
      </section>
    </main>
  )
}
