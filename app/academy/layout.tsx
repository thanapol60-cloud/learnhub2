import { AcademyHeader } from '@/components/academy-header'
import { AcademyFooter } from '@/components/academy-footer'
import { ACADEMY_SCOPE_ID, ACADEMY_THEME_SCRIPT, AcademyBottomNav } from '@/components/academy-chrome'

// ทุกหน้าใต้ /academy มีธีม ส่วนหัว ส่วนท้าย และเมนูล่างของตัวเอง (สว่างเป็นค่าเริ่มต้นเหมือนต้นแบบ)
export default function AcademyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div id={ACADEMY_SCOPE_ID} className="academy-light min-h-screen bg-slate-50 text-slate-900" suppressHydrationWarning>
      <script dangerouslySetInnerHTML={{ __html: ACADEMY_THEME_SCRIPT }} />
      <AcademyHeader />
      {children}
      <AcademyFooter />
      <AcademyBottomNav />
    </div>
  )
}
