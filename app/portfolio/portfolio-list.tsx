'use client'

import { useMemo, useState } from 'react'
import { EmptyState } from '@/components/ui'
import { IconClock, IconUsers } from '@/components/icons'
import {
  formatThaiDate,
  PORTFOLIO_CATEGORIES,
  PORTFOLIO_CATEGORY_KEYS,
  PortfolioCategory,
} from '@/lib/portfolio'

export interface PortfolioEntry {
  id: string
  title: string
  organization: string
  category: string
  eventDate: string
  location: string | null
  attendees: number | null
  description: string | null
  imageUrl: string | null
}

export function PortfolioList({ items }: { items: PortfolioEntry[] }) {
  const [filter, setFilter] = useState<PortfolioCategory | 'all'>('all')

  const counts = useMemo(() => {
    const c: Record<string, number> = {}
    for (const item of items) c[item.category] = (c[item.category] ?? 0) + 1
    return c
  }, [items])

  const shown = filter === 'all' ? items : items.filter((i) => i.category === filter)
  const totalAttendees = items.reduce((sum, i) => sum + (i.attendees ?? 0), 0)
  const organizations = new Set(items.map((i) => i.organization)).size

  const chip = (active: boolean) =>
    `rounded-full border px-4 py-2 text-sm font-medium transition-colors ${
      active
        ? 'border-brand-600 bg-brand-600 text-brand-950'
        : 'border-slate-200 bg-white text-slate-700 hover:border-brand-400 hover:text-brand-800'
    }`

  return (
    <>
      <dl className="grid grid-cols-3 gap-3 sm:max-w-xl">
        {[
          ['ครั้งที่จัดอบรม', items.length],
          ['หน่วยงาน', organizations],
          ['ผู้เข้าอบรม', totalAttendees.toLocaleString('th-TH')],
        ].map(([label, value]) => (
          <div key={label} className="card p-4">
            <dt className="text-xs text-slate-500">{label}</dt>
            <dd className="mt-1 text-2xl font-semibold text-brand-700">{value}</dd>
          </div>
        ))}
      </dl>

      <div className="mt-8 flex flex-wrap gap-2" role="group" aria-label="กรองตามประเภทหน่วยงาน">
        <button type="button" onClick={() => setFilter('all')} className={chip(filter === 'all')} aria-pressed={filter === 'all'}>
          ทั้งหมด ({items.length})
        </button>
        {PORTFOLIO_CATEGORY_KEYS.filter((key) => counts[key]).map((key) => (
          <button key={key} type="button" onClick={() => setFilter(key)} className={chip(filter === key)} aria-pressed={filter === key}>
            {PORTFOLIO_CATEGORIES[key]} ({counts[key]})
          </button>
        ))}
      </div>

      {shown.length === 0 ? (
        <div className="mt-8">
          <EmptyState title="ยังไม่มีผลงานในหมวดนี้" />
        </div>
      ) : (
        <ul className="mt-8 grid gap-5 md:grid-cols-2 lg:grid-cols-3">
          {shown.map((item) => (
            <li key={item.id} className="card card-hover flex flex-col overflow-hidden">
              {item.imageUrl && (
                // eslint-disable-next-line @next/next/no-img-element
                <img src={item.imageUrl} alt="" loading="lazy" className="aspect-[3/2] w-full object-cover" />
              )}
              <div className="flex flex-1 flex-col p-6">
              <span className="self-start rounded-full bg-brand-50 px-3 py-1 text-xs font-medium text-brand-800">
                {PORTFOLIO_CATEGORIES[item.category as PortfolioCategory] ?? item.category}
              </span>
              <h2 className="mt-4 text-lg font-semibold leading-snug text-slate-900">{item.title}</h2>
              <p className="mt-1 text-sm font-medium text-brand-700">{item.organization}</p>
              {item.description && (
                <p className="mt-3 line-clamp-4 text-sm leading-relaxed text-slate-600">{item.description}</p>
              )}
              <div className="mt-auto flex flex-wrap gap-x-4 gap-y-1 pt-5 text-xs text-slate-500">
                <span className="inline-flex items-center gap-1">
                  <IconClock className="h-3.5 w-3.5" />
                  {formatThaiDate(item.eventDate)}
                </span>
                {item.attendees != null && (
                  <span className="inline-flex items-center gap-1">
                    <IconUsers className="h-3.5 w-3.5" />
                    {item.attendees.toLocaleString('th-TH')} คน
                  </span>
                )}
                {item.location && <span>{item.location}</span>}
              </div>
              </div>
            </li>
          ))}
        </ul>
      )}
    </>
  )
}
