'use client'

import { useEffect, useState } from 'react'
import { AdminShell } from '@/components/admin-shell'
import { EmptyState, Spinner } from '@/components/ui'
import { IconPlus } from '@/components/icons'
import { formatThaiDate, PORTFOLIO_CATEGORIES, PORTFOLIO_CATEGORY_KEYS, PortfolioCategory } from '@/lib/portfolio'

interface Item {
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

const EMPTY = {
  title: '',
  organization: '',
  category: 'corporate' as PortfolioCategory,
  eventDate: new Date().toISOString().slice(0, 10),
  location: '',
  attendees: '',
  description: '',
  imageUrl: '',
}

export default function AdminPortfolioPage() {
  const [items, setItems] = useState<Item[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(EMPTY)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = async () => {
    const res = await fetch('/api/admin/portfolio')
    if (res.ok) setItems((await res.json()).items)
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  const set = (key: keyof typeof EMPTY) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const startCreate = () => {
    setForm(EMPTY)
    setEditingId(null)
    setError('')
    setShowForm(true)
  }

  const startEdit = (item: Item) => {
    setForm({
      title: item.title,
      organization: item.organization,
      category: item.category as PortfolioCategory,
      eventDate: item.eventDate.slice(0, 10),
      location: item.location ?? '',
      attendees: item.attendees?.toString() ?? '',
      description: item.description ?? '',
      imageUrl: item.imageUrl ?? '',
    })
    setEditingId(item.id)
    setError('')
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    const res = await fetch(editingId ? `/api/admin/portfolio/${editingId}` : '/api/admin/portfolio', {
      method: editingId ? 'PATCH' : 'POST',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify(form),
    })
    setSaving(false)
    if (!res.ok) {
      setError((await res.json().catch(() => ({}))).error ?? 'บันทึกไม่สำเร็จ')
      return
    }
    setShowForm(false)
    setEditingId(null)
    await load()
  }

  const remove = async (item: Item) => {
    if (!confirm(`ลบผลงาน "${item.title}" ?`)) return
    const res = await fetch(`/api/admin/portfolio/${item.id}`, { method: 'DELETE' })
    if (res.ok) setItems((list) => list.filter((i) => i.id !== item.id))
  }

  const label = 'mb-1.5 block text-sm font-medium text-slate-700'

  return (
    <AdminShell
      title="ผลงานการอบรม"
      description="รายการที่แสดงในหน้า /portfolio พร้อมปุ่มกรองตามประเภทหน่วยงาน"
      actions={
        <button onClick={startCreate} className="btn btn-primary">
          <IconPlus className="h-4 w-4" /> เพิ่มผลงาน
        </button>
      }
    >
      {showForm && (
        <form onSubmit={save} className="card mb-8 space-y-4 p-6">
          <h2 className="text-lg font-semibold text-slate-900">{editingId ? 'แก้ไขผลงาน' : 'เพิ่มผลงานใหม่'}</h2>
          <div className="grid gap-4 md:grid-cols-2">
            <div>
              <label htmlFor="p-title" className={label}>ชื่อการอบรม *</label>
              <input id="p-title" className="input" value={form.title} onChange={set('title')} required />
            </div>
            <div>
              <label htmlFor="p-org" className={label}>หน่วยงาน *</label>
              <input id="p-org" className="input" value={form.organization} onChange={set('organization')} required />
            </div>
            <div>
              <label htmlFor="p-cat" className={label}>ประเภทหน่วยงาน</label>
              <select id="p-cat" className="input" value={form.category} onChange={set('category')}>
                {PORTFOLIO_CATEGORY_KEYS.map((k) => (
                  <option key={k} value={k}>{PORTFOLIO_CATEGORIES[k]}</option>
                ))}
              </select>
            </div>
            <div>
              <label htmlFor="p-date" className={label}>วันที่จัด *</label>
              <input id="p-date" type="date" className="input" value={form.eventDate} onChange={set('eventDate')} required />
            </div>
            <div>
              <label htmlFor="p-loc" className={label}>สถานที่</label>
              <input id="p-loc" className="input" value={form.location} onChange={set('location')} placeholder="เช่น ออนไลน์ / ห้องประชุมของหน่วยงาน" />
            </div>
            <div>
              <label htmlFor="p-att" className={label}>จำนวนผู้เข้าอบรม</label>
              <input id="p-att" type="number" min={0} className="input" value={form.attendees} onChange={set('attendees')} />
            </div>
          </div>
          <div>
            <label htmlFor="p-img" className={label}>รูปภาพ (พาธใน public/ หรือ https://)</label>
            <input id="p-img" className="input" value={form.imageUrl} onChange={set('imageUrl')} placeholder="/images/site/portfolio-school.webp" />
          </div>
          <div>
            <label htmlFor="p-desc" className={label}>รายละเอียด</label>
            <textarea id="p-desc" rows={4} className="input" value={form.description} onChange={set('description')} />
          </div>
          {error && <p className="text-sm text-red-700">{error}</p>}
          <div className="flex gap-3">
            <button type="submit" disabled={saving} className="btn btn-primary">{saving ? 'กำลังบันทึก...' : 'บันทึก'}</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary">ยกเลิก</button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="flex justify-center py-16"><Spinner /></div>
      ) : items.length === 0 ? (
        <EmptyState title="ยังไม่มีผลงาน" description="กด เพิ่มผลงาน เพื่อเริ่มต้น" />
      ) : (
        <div className="card overflow-x-auto">
          <table className="w-full min-w-[720px] text-sm">
            <thead className="border-b border-slate-200 text-left text-xs text-slate-500">
              <tr>
                <th className="px-4 py-3 font-medium">การอบรม</th>
                <th className="px-4 py-3 font-medium">ประเภท</th>
                <th className="px-4 py-3 font-medium">วันที่</th>
                <th className="px-4 py-3 text-right font-medium">ผู้เข้า</th>
                <th className="px-4 py-3" />
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {items.map((item) => (
                <tr key={item.id}>
                  <td className="px-4 py-3">
                    <p className="font-medium text-slate-900">{item.title}</p>
                    <p className="text-xs text-slate-500">{item.organization}</p>
                  </td>
                  <td className="px-4 py-3 text-slate-700">{PORTFOLIO_CATEGORIES[item.category as PortfolioCategory] ?? item.category}</td>
                  <td className="px-4 py-3 text-slate-700">{formatThaiDate(item.eventDate)}</td>
                  <td className="px-4 py-3 text-right text-slate-700">{item.attendees ?? '-'}</td>
                  <td className="whitespace-nowrap px-4 py-3 text-right">
                    <button onClick={() => startEdit(item)} className="btn btn-sm btn-ghost">แก้ไข</button>
                    <button onClick={() => remove(item)} className="btn btn-sm btn-ghost text-red-700">ลบ</button>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </AdminShell>
  )
}
