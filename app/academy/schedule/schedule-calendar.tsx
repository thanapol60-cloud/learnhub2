'use client'

import Link from 'next/link'
import { useMemo, useState } from 'react'
import { LIVE_SESSIONS, MODE_LABEL, SessionMode, thaiDate } from '@/lib/academy-schedule'
import { formatTHB } from '@/lib/enrollment-status'

const WEEKDAYS = ['อา', 'จ', 'อ', 'พ', 'พฤ', 'ศ', 'ส']
const FILTERS: { key: 'all' | SessionMode; label: string }[] = [
  { key: 'all', label: 'ทั้งหมด' },
  { key: 'online', label: 'ออนไลน์' },
  { key: 'onsite', label: 'ในสถานที่' },
]

function pad(n: number) {
  return String(n).padStart(2, '0')
}

export function ScheduleCalendar({ today }: { today: string }) {
  const [year, setYear] = useState(Number(today.slice(0, 4)))
  const [month, setMonth] = useState(Number(today.slice(5, 7)) - 1)
  const [mode, setMode] = useState<'all' | SessionMode>('all')
  const [picked, setPicked] = useState<string | null>(null)

  const sessions = useMemo(() => LIVE_SESSIONS.filter((s) => mode === 'all' || s.mode === mode), [mode])
  const prefix = `${year}-${pad(month + 1)}`
  const inMonth = sessions.filter((s) => s.date.startsWith(prefix)).sort((a, b) => a.date.localeCompare(b.date))
  const byDay = new Map<string, typeof sessions>()
  inMonth.forEach((s) => byDay.set(s.date, [...(byDay.get(s.date) ?? []), s]))

  const firstWeekday = new Date(Date.UTC(year, month, 1)).getUTCDay()
  const days = new Date(Date.UTC(year, month + 1, 0)).getUTCDate()
  const cells: (number | null)[] = [...Array(firstWeekday).fill(null), ...Array.from({ length: days }, (_, i) => i + 1)]
  while (cells.length % 7) cells.push(null)

  const shift = (delta: number) => {
    const d = new Date(Date.UTC(year, month + delta, 1))
    setYear(d.getUTCFullYear())
    setMonth(d.getUTCMonth())
    setPicked(null)
  }

  const monthLabel = new Date(Date.UTC(year, month, 1)).toLocaleDateString('th-TH', { month: 'long', year: 'numeric', timeZone: 'UTC' })
  const list = picked ? byDay.get(picked) ?? [] : inMonth

  return (
    <div className="grid gap-8 lg:grid-cols-[1fr_22rem]">
      <div className="card p-5">
        <div className="flex flex-wrap items-center justify-between gap-3">
          <div className="flex items-center gap-2">
            <button onClick={() => shift(-1)} className="btn btn-secondary btn-sm" aria-label="เดือนก่อน">‹</button>
            <h2 className="min-w-[9rem] text-center text-lg font-bold text-slate-900">{monthLabel}</h2>
            <button onClick={() => shift(1)} className="btn btn-secondary btn-sm" aria-label="เดือนถัดไป">›</button>
          </div>
          <div className="flex gap-1.5">
            {FILTERS.map((f) => (
              <button
                key={f.key}
                onClick={() => setMode(f.key)}
                className={`rounded-full px-3 py-1.5 text-sm font-medium ${mode === f.key ? 'bg-brand-600 text-brand-950' : 'text-slate-600 hover:bg-slate-100'}`}
              >
                {f.label}
              </button>
            ))}
          </div>
        </div>

        <div className="mt-5 grid grid-cols-7 gap-1 text-center text-xs font-semibold text-slate-500">
          {WEEKDAYS.map((d) => <div key={d} className="py-2">{d}</div>)}
        </div>
        <div className="grid grid-cols-7 gap-1">
          {cells.map((day, i) => {
            if (!day) return <div key={i} className="aspect-square sm:aspect-[4/3]" />
            const iso = `${prefix}-${pad(day)}`
            const items = byDay.get(iso) ?? []
            const isToday = iso === today
            const isPicked = iso === picked
            return (
              <button
                key={i}
                onClick={() => setPicked(isPicked ? null : iso)}
                disabled={items.length === 0}
                className={`flex aspect-square flex-col items-center rounded-lg border p-1 text-sm transition sm:aspect-[4/3] sm:items-start sm:p-2 ${
                  isPicked ? 'border-brand-600 bg-brand-50' : items.length ? 'border-slate-200 bg-white hover:border-brand-500' : 'border-transparent'
                } ${iso < today ? 'opacity-50' : ''}`}
              >
                <span className={`flex h-6 w-6 items-center justify-center rounded-full text-xs ${isToday ? 'bg-brand-600 font-bold text-brand-950' : 'text-slate-700'}`}>{day}</span>
                {items.length > 0 && (
                  <>
                    <span className="mt-1 h-1.5 w-1.5 rounded-full bg-brand-600 sm:hidden" />
                    <span className="mt-1 hidden w-full truncate rounded bg-brand-600/15 px-1 text-left text-[0.7rem] font-medium text-brand-700 sm:block">
                      {items[0].title}
                    </span>
                  </>
                )}
              </button>
            )
          })}
        </div>
      </div>

      <div>
        <div className="flex items-center justify-between">
          <h2 className="font-bold text-slate-900">{picked ? `รอบวันที่ ${thaiDate(picked)}` : `รอบเรียนใน${monthLabel}`}</h2>
          {picked && <button onClick={() => setPicked(null)} className="text-sm text-slate-500 hover:text-slate-900">ดูทั้งเดือน</button>}
        </div>
        {list.length === 0 ? (
          <p className="card mt-3 p-6 text-center text-sm text-slate-500">ยังไม่มีรอบเรียนสดในช่วงนี้</p>
        ) : (
          <ul className="mt-3 space-y-3">
            {list.map((s) => (
              <li key={s.id} className={`card p-4 ${s.date < today ? 'opacity-60' : ''}`}>
                <p className="text-xs font-semibold text-brand-700">{thaiDate(s.date)} · {s.time}</p>
                <p className="mt-1 font-semibold text-slate-900">{s.title}</p>
                <p className="mt-1 text-sm text-slate-500">{MODE_LABEL[s.mode]} · {s.place} · {s.seats} ที่นั่ง</p>
                <div className="mt-3 flex items-center justify-between">
                  <span className="font-bold text-slate-900">{s.price ? formatTHB(s.price) : 'ฟรี'}</span>
                  {s.date < today ? (
                    <span className="text-xs text-slate-500">จบการอบรมแล้ว</span>
                  ) : (
                    <Link href={`/training/${s.program}`} className="btn btn-secondary btn-sm">ดูหลักสูตร</Link>
                  )}
                </div>
              </li>
            ))}
          </ul>
        )}
      </div>
    </div>
  )
}
