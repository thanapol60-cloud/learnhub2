import { AcademyHeader } from '@/components/academy-header'
import { SiteFooter } from '@/components/site-footer'

// ทุกหน้าใต้ /academy ใช้ส่วนหัวของแพลตฟอร์มเรียน (ค้นหา ตะกร้า เมนูบัญชี)
export default function AcademyLayout({ children }: { children: React.ReactNode }) {
  return (
    <div className="min-h-screen bg-slate-50">
      <AcademyHeader />
      {children}
      <SiteFooter />
    </div>
  )
}
