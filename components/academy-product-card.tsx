import Link from 'next/link'
import { TopicIcon } from './icons'
import { DigitalProduct, PRODUCT_TYPE_LABEL, ProductType } from '@/lib/academy-products'
import { formatTHB } from '@/lib/enrollment-status'

export const PRODUCT_TONE: Record<ProductType, string> = {
  ebook: 'linear-gradient(135deg,#f5843a,#b4470c)',
  prompt: 'linear-gradient(135deg,#7c6cf0,#4338ca)',
  code: 'linear-gradient(135deg,#14b8a6,#0f766e)',
}

export function ProductCover({ product, large = false }: { product: DigitalProduct; large?: boolean }) {
  return (
    <div className={`flex aspect-video items-center justify-center text-white ${large ? 'rounded-2xl' : ''}`} style={{ background: PRODUCT_TONE[product.type] }}>
      <TopicIcon name={product.icon} className={large ? 'h-28 w-28 opacity-90' : 'h-16 w-16 opacity-90'} />
    </div>
  )
}

export function ProductPrice({ product, className = '' }: { product: DigitalProduct; className?: string }) {
  return (
    <span className={`inline-flex items-baseline gap-2 ${className}`}>
      <span className="font-bold text-brand-700">{product.price ? formatTHB(product.price) : 'ฟรี'}</span>
      {product.originalPrice && <span className="text-sm text-slate-400 line-through">{formatTHB(product.originalPrice)}</span>}
    </span>
  )
}

export function ProductCard({ product }: { product: DigitalProduct }) {
  return (
    <Link
      href={`/academy/store/${product.id}`}
      className="group flex h-full flex-col overflow-hidden rounded-2xl border border-slate-200 bg-white transition-all hover:-translate-y-0.5 hover:border-brand-400 hover:shadow-raised"
    >
      <ProductCover product={product} />
      <div className="flex flex-1 flex-col p-4">
        <div className="flex items-center gap-1.5">
          <span className="rounded-md bg-band px-2 py-1 text-[11px] font-semibold text-slate-700">{PRODUCT_TYPE_LABEL[product.type]}</span>
          {product.price === 0 && <span className="rounded-full bg-emerald-500 px-2 py-0.5 text-xs font-semibold text-white">ฟรี</span>}
        </div>
        <h3 className="mt-2 line-clamp-2 font-semibold leading-snug text-slate-900 group-hover:text-brand-700">{product.title}</h3>
        <p className="mt-1 line-clamp-2 text-sm text-slate-500">{product.summary}</p>
        <div className="mt-auto flex items-center justify-between pt-4">
          <span className="text-xs text-slate-500">{product.views.toLocaleString('th-TH')} เข้าชม</span>
          <ProductPrice product={product} />
        </div>
        <span className="btn btn-secondary btn-sm mt-3 w-full">{product.price ? 'ดูรายละเอียด' : 'รับฟรี'}</span>
      </div>
    </Link>
  )
}
