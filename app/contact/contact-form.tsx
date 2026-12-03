'use client'

import { useState } from 'react'

// ฟอร์มนี้ไม่ส่งข้อมูลเข้าเซิร์ฟเวอร์ — เรียบเรียงเป็นอีเมลแล้วเปิดโปรแกรมอีเมลของผู้ใช้
// ข้อมูลติดต่อของผู้ใช้จึงไม่ถูกเก็บไว้ในฐานข้อมูลของเว็บ
export function ContactForm({ email, course = '' }: { email: string; course?: string }) {
  const [form, setForm] = useState({
    name: '',
    organization: '',
    topic: course ? `หลักสูตร: ${course}` : 'ภาษาอังกฤษ',
    format: 'In-house',
    attendees: '',
    date: '',
    message: '',
  })
  const [error, setError] = useState('')

  const set = (key: keyof typeof form) => (
    e: React.ChangeEvent<HTMLInputElement | HTMLSelectElement | HTMLTextAreaElement>
  ) => setForm((f) => ({ ...f, [key]: e.target.value }))

  const submit = (e: React.FormEvent) => {
    e.preventDefault()
    if (!form.name.trim() || !form.organization.trim()) {
      setError('กรุณากรอกชื่อและหน่วยงาน')
      return
    }
    setError('')
    const body = [
      `ชื่อผู้ติดต่อ: ${form.name}`,
      `หน่วยงาน: ${form.organization}`,
      `หัวข้อ: ${form.topic}`,
      `รูปแบบ: ${form.format}`,
      `จำนวนผู้เข้าอบรม: ${form.attendees || '-'}`,
      `วันที่สะดวก: ${form.date || '-'}`,
      '',
      form.message,
    ].join('\n')
    const subject = `เชิญวิทยากร: ${form.topic} — ${form.organization}`
    window.location.href = `mailto:${email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`
  }

  const label = 'mb-1.5 block text-sm font-medium text-slate-700'

  return (
    <form onSubmit={submit} className="card space-y-4 p-6 sm:p-8">
      <div>
        <h2 className="text-lg font-semibold text-slate-900">แบบฟอร์มเชิญวิทยากร</h2>
        <p className="mt-1 text-sm text-slate-600">กดส่งแล้วจะเปิดโปรแกรมอีเมลพร้อมข้อความที่กรอกไว้</p>
      </div>
      <div className="grid gap-4 sm:grid-cols-2">
        <div>
          <label htmlFor="c-name" className={label}>ชื่อผู้ติดต่อ *</label>
          <input id="c-name" className="input" value={form.name} onChange={set('name')} required />
        </div>
        <div>
          <label htmlFor="c-org" className={label}>หน่วยงาน *</label>
          <input id="c-org" className="input" value={form.organization} onChange={set('organization')} required />
        </div>
        <div>
          <label htmlFor="c-topic" className={label}>หัวข้อ</label>
          <select id="c-topic" className="input" value={form.topic} onChange={set('topic')}>
            {course && <option>{`หลักสูตร: ${course}`}</option>}
            <option>ภาษาอังกฤษ</option>
            <option>คณิตศาสตร์</option>
            <option>วิทยาศาสตร์</option>
            <option>การใช้ระบบวัดระดับ LearnHub</option>
            <option>อื่น ๆ</option>
          </select>
        </div>
        <div>
          <label htmlFor="c-format" className={label}>รูปแบบ</label>
          <select id="c-format" className="input" value={form.format} onChange={set('format')}>
            <option>In-house</option>
            <option>Online</option>
            <option>Hybrid</option>
          </select>
        </div>
        <div>
          <label htmlFor="c-att" className={label}>จำนวนผู้เข้าอบรม</label>
          <input id="c-att" type="number" min={1} className="input" value={form.attendees} onChange={set('attendees')} />
        </div>
        <div>
          <label htmlFor="c-date" className={label}>วันที่สะดวก</label>
          <input id="c-date" type="date" className="input" value={form.date} onChange={set('date')} />
        </div>
      </div>
      <div>
        <label htmlFor="c-msg" className={label}>รายละเอียดเพิ่มเติม</label>
        <textarea id="c-msg" rows={5} className="input" value={form.message} onChange={set('message')} />
      </div>
      {error && <p className="text-sm text-red-700">{error}</p>}
      <button type="submit" className="btn btn-lg btn-primary w-full sm:w-auto">ส่งคำขอทางอีเมล</button>
    </form>
  )
}
