import { Fragment, ReactNode } from 'react'

// แปลงเนื้อหาบทความ (ข้อความธรรมดา) เป็น HTML โดยไม่ใช้ dangerouslySetInnerHTML
// ย่อหน้าคั่นด้วยบรรทัดว่าง, "## " = หัวข้อ, บรรทัดขึ้นต้น "- " = รายการ, **ตัวหนา**
function inline(text: string): ReactNode {
  return text.split(/(\*\*[^*]+\*\*)/g).map((part, i) =>
    part.startsWith('**') && part.endsWith('**') ? (
      <strong key={i} className="font-semibold text-slate-900">{part.slice(2, -2)}</strong>
    ) : (
      <Fragment key={i}>{part}</Fragment>
    )
  )
}

export function ArticleBody({ content }: { content: string }) {
  const blocks = content.replace(/\r\n/g, '\n').split(/\n\s*\n/).map((b) => b.trim()).filter(Boolean)
  return (
    <div className="space-y-5 text-base leading-loose text-slate-700">
      {blocks.map((block, i) => {
        if (block.startsWith('## ')) {
          return (
            <h2 key={i} className="pt-4 text-xl font-semibold text-slate-900">
              {block.slice(3)}
            </h2>
          )
        }
        const lines = block.split('\n')
        if (lines.every((l) => l.trim().startsWith('- '))) {
          return (
            <ul key={i} className="list-disc space-y-2 pl-6 marker:text-brand-600">
              {lines.map((l, j) => (
                <li key={j}>{inline(l.trim().slice(2))}</li>
              ))}
            </ul>
          )
        }
        return <p key={i}>{inline(lines.join(' '))}</p>
      })}
    </div>
  )
}
