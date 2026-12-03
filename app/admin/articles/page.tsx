'use client'

import Link from 'next/link'
import { useEffect, useState } from 'react'
import { AdminShell } from '@/components/admin-shell'
import { EmptyState, Spinner } from '@/components/ui'
import { IconPlus } from '@/components/icons'
import { ArticleBody } from '@/lib/article-content'
import { ARTICLE_CATEGORIES, ArticleCategory, formatThaiDate } from '@/lib/portfolio'

interface Article {
  id: string
  title: string
  excerpt: string
  content: string
  category: string
  imageUrl: string | null
  published: boolean
  publishedAt: string
}

const EMPTY = {
  title: '',
  excerpt: '',
  content: '',
  category: 'general' as ArticleCategory,
  imageUrl: '',
  published: true,
}

export default function AdminArticlesPage() {
  const [articles, setArticles] = useState<Article[]>([])
  const [loading, setLoading] = useState(true)
  const [form, setForm] = useState(EMPTY)
  const [editingId, setEditingId] = useState<string | null>(null)
  const [showForm, setShowForm] = useState(false)
  const [preview, setPreview] = useState(false)
  const [saving, setSaving] = useState(false)
  const [error, setError] = useState('')

  const load = async () => {
    const res = await fetch('/api/admin/articles')
    if (res.ok) setArticles((await res.json()).articles)
    setLoading(false)
  }

  useEffect(() => {
    load()
  }, [])

  const set = (key: 'title' | 'excerpt' | 'content' | 'category' | 'imageUrl') => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const open = (article?: Article) => {
    setForm(
      article
        ? {
            title: article.title,
            excerpt: article.excerpt,
            content: article.content,
            category: article.category as ArticleCategory,
            imageUrl: article.imageUrl ?? '',
            published: article.published,
          }
        : EMPTY
    )
    setEditingId(article?.id ?? null)
    setPreview(false)
    setError('')
    setShowForm(true)
    window.scrollTo({ top: 0, behavior: 'smooth' })
  }

  const save = async (e: React.FormEvent) => {
    e.preventDefault()
    setSaving(true)
    setError('')
    const res = await fetch(editingId ? `/api/admin/articles/${editingId}` : '/api/admin/articles', {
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
    await load()
  }

  const togglePublished = async (a: Article) => {
    const res = await fetch(`/api/admin/articles/${a.id}`, {
      method: 'PATCH',
      headers: { 'Content-Type': 'application/json' },
      body: JSON.stringify({ published: !a.published }),
    })
    if (res.ok) await load()
  }

  const remove = async (a: Article) => {
    if (!confirm(`ลบบทความ "${a.title}" ? ลบแล้วกู้คืนไม่ได้`)) return
    const res = await fetch(`/api/admin/articles/${a.id}`, { method: 'DELETE' })
    if (res.ok) setArticles((list) => list.filter((x) => x.id !== a.id))
  }

  const label = 'mb-1.5 block text-sm font-medium text-slate-700'

  return (
    <AdminShell
      title="บทความ"
      description="เขียนและเผยแพร่บทความที่หน้า /articles ฉบับร่างจะไม่แสดงต่อผู้เข้าชม"
      actions={
        <button onClick={() => open()} className="btn btn-primary">
          <IconPlus className="h-4 w-4" /> เขียนบทความ
        </button>
      }
    >
      {showForm && (
        <form onSubmit={save} className="card mb-8 space-y-4 p-6">
          <div className="flex items-center justify-between gap-3">
            <h2 className="text-lg font-semibold text-slate-900">{editingId ? 'แก้ไขบทความ' : 'บทความใหม่'}</h2>
            <button type="button" onClick={() => setPreview((v) => !v)} className="btn btn-sm btn-secondary">
              {preview ? 'กลับไปแก้ไข' : 'ดูตัวอย่าง'}
            </button>
          </div>

          {preview ? (
            <div className="rounded-lg border border-slate-200 p-6">
              <h1 className="text-2xl font-semibold text-slate-900">{form.title || '(ยังไม่มีชื่อ)'}</h1>
              <p className="mt-3 text-slate-600">{form.excerpt}</p>
              <div className="mt-6"><ArticleBody content={form.content} /></div>
            </div>
          ) : (
            <>
              <div className="grid gap-4 md:grid-cols-[2fr_1fr]">
                <div>
                  <label htmlFor="a-title" className={label}>ชื่อบทความ *</label>
                  <input id="a-title" className="input" value={form.title} onChange={set('title')} required />
                </div>
                <div>
                  <label htmlFor="a-cat" className={label}>หมวด</label>
                  <select id="a-cat" className="input" value={form.category} onChange={set('category')}>
                    {Object.entries(ARTICLE_CATEGORIES).map(([k, v]) => (
                      <option key={k} value={k}>{v}</option>
                    ))}
                  </select>
                </div>
              </div>
              <div>
                <label htmlFor="a-ex" className={label}>เกริ่นนำ (เว้นว่างได้ จะใช้ย่อหน้าแรก)</label>
                <textarea id="a-ex" rows={2} className="input" value={form.excerpt} onChange={set('excerpt')} />
              </div>
              <div>
                <label htmlFor="a-img" className={label}>รูปปก (พาธใน public/ หรือ https://)</label>
                <input id="a-img" className="input" value={form.imageUrl} onChange={set('imageUrl')} placeholder="/images/site/article-writing.webp" />
              </div>
              <div>
                <label htmlFor="a-body" className={label}>เนื้อหา *</label>
                <textarea id="a-body" rows={14} className="input font-mono text-sm" value={form.content} onChange={set('content')} required />
                <p className="mt-1.5 text-xs text-slate-500">
                  เว้นบรรทัดว่างเพื่อขึ้นย่อหน้าใหม่ · ขึ้นต้นบรรทัดด้วย &quot;## &quot; เป็นหัวข้อ · &quot;- &quot; เป็นรายการ · **ข้อความ** เป็นตัวหนา
                </p>
              </div>
            </>
          )}

          <label className="flex items-center gap-2 text-sm text-slate-700">
            <input
              type="checkbox"
              checked={form.published}
              onChange={(e) => setForm((f) => ({ ...f, published: e.target.checked }))}
            />
            เผยแพร่ทันที
          </label>
          {error && <p className="text-sm text-red-700">{error}</p>}
          <div className="flex gap-3">
            <button type="submit" disabled={saving} className="btn btn-primary">{saving ? 'กำลังบันทึก...' : 'บันทึก'}</button>
            <button type="button" onClick={() => setShowForm(false)} className="btn btn-secondary">ยกเลิก</button>
          </div>
        </form>
      )}

      {loading ? (
        <div className="flex justify-center py-16"><Spinner /></div>
      ) : articles.length === 0 ? (
        <EmptyState title="ยังไม่มีบทความ" description="กด เขียนบทความ เพื่อเริ่มต้น" />
      ) : (
        <ul className="space-y-3">
          {articles.map((a) => (
            <li key={a.id} className="card flex flex-col gap-3 p-5 sm:flex-row sm:items-center sm:justify-between">
              <div className="min-w-0">
                <div className="flex flex-wrap items-center gap-2 text-xs">
                  <span className={`rounded-full px-2 py-0.5 font-medium ${a.published ? 'bg-emerald-50 text-emerald-700' : 'bg-amber-50 text-amber-700'}`}>
                    {a.published ? 'เผยแพร่แล้ว' : 'ฉบับร่าง'}
                  </span>
                  <span className="text-slate-500">{ARTICLE_CATEGORIES[a.category as ArticleCategory] ?? a.category} · {formatThaiDate(a.publishedAt)}</span>
                </div>
                <p className="mt-1.5 truncate font-medium text-slate-900">{a.title}</p>
              </div>
              <div className="flex shrink-0 flex-wrap gap-1">
                {a.published && (
                  <Link href={`/articles/${a.id}`} target="_blank" className="btn btn-sm btn-ghost">เปิดดู</Link>
                )}
                <button onClick={() => togglePublished(a)} className="btn btn-sm btn-ghost">
                  {a.published ? 'ซ่อน' : 'เผยแพร่'}
                </button>
                <button onClick={() => open(a)} className="btn btn-sm btn-ghost">แก้ไข</button>
                <button onClick={() => remove(a)} className="btn btn-sm btn-ghost text-red-700">ลบ</button>
              </div>
            </li>
          ))}
        </ul>
      )}
    </AdminShell>
  )
}
