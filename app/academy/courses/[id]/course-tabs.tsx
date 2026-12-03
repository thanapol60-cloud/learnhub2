'use client'

import { useState } from 'react'

const TABS = [
  { key: 'detail', label: 'รายละเอียด' },
  { key: 'content', label: 'เนื้อหา' },
  { key: 'review', label: 'รีวิว' },
] as const

type TabKey = (typeof TABS)[number]['key']

export function CourseTabs({
  detail,
  content,
  review,
  counts,
}: {
  detail: React.ReactNode
  content: React.ReactNode
  review: React.ReactNode
  counts: Partial<Record<TabKey, number>>
}) {
  const [tab, setTab] = useState<TabKey>('detail')
  return (
    <div>
      <div role="tablist" className="flex gap-1 border-b border-slate-200">
        {TABS.map((t) => (
          <button
            key={t.key}
            role="tab"
            aria-selected={tab === t.key}
            onClick={() => setTab(t.key)}
            className={`-mb-px border-b-2 px-4 py-3 text-sm font-semibold transition ${
              tab === t.key ? 'border-brand-600 text-brand-700' : 'border-transparent text-slate-500 hover:text-slate-900'
            }`}
          >
            {t.label}
            {counts[t.key] !== undefined && <span className="ml-1.5 text-xs font-normal text-slate-400">({counts[t.key]})</span>}
          </button>
        ))}
      </div>
      <div role="tabpanel" className="pt-6">
        {tab === 'detail' ? detail : tab === 'content' ? content : review}
      </div>
    </div>
  )
}
