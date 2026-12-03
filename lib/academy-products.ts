/** สินค้าดิจิทัล (ข้อมูลตัวอย่าง) — สั่งซื้อผ่านทีมงานทางหน้า /contact */
export type ProductType = 'ebook' | 'prompt' | 'code'

export interface DigitalProduct {
  id: string
  type: ProductType
  title: string
  summary: string
  price: number
  pages: string
  icon: string
  views: number
  originalPrice?: number // ราคาเต็มก่อนลด (แสดงขีดฆ่า)
}

export const PRODUCT_TYPE_LABEL: Record<ProductType, string> = { ebook: 'eBook', prompt: 'Prompt', code: 'ชุดโค้ด' }

export const DIGITAL_PRODUCTS: DigitalProduct[] = [
  { id: 'p01', type: 'ebook', title: 'คู่มือ CEFR ฉบับครูไทย', summary: 'อธิบายระดับ A1–C2 พร้อมตัวอย่างข้อสอบและเกณฑ์ตัดสินที่ใช้ในห้องเรียนได้ทันที', price: 0, pages: '48 หน้า', icon: 'teach', views: 1820, originalPrice: 299 },
  { id: 'p02', type: 'ebook', title: 'AI สำหรับงานสำนักงาน 30 เคสจริง', summary: 'รวมงานเอกสาร อีเมล สรุปประชุม และตาราง ที่ใช้ AI ช่วยลดเวลาได้ พร้อมขั้นตอน', price: 290, pages: '96 หน้า', icon: 'office', views: 940 },
  { id: 'p03', type: 'prompt', title: 'ชุด Prompt งานเอกสารราชการ', summary: 'prompt สำเร็จรูป 60 แบบ สำหรับหนังสือราชการ บันทึกข้อความ และรายงานผล', price: 199, pages: '60 prompts', icon: 'pen', views: 1230 },
  { id: 'p04', type: 'prompt', title: 'ชุด Prompt ออกข้อสอบตามระดับ', summary: 'สั่ง AI ร่างข้อสอบปรนัยแยกตามระดับ CEFR และตามหัวข้อไวยากรณ์ พร้อมตัวตรวจคุณภาพ', price: 149, pages: '40 prompts', icon: 'chart', views: 610 },
  { id: 'p05', type: 'prompt', title: 'ชุด Prompt งานวิจัยและทบทวนวรรณกรรม', summary: 'ค้นแหล่งอ้างอิง สรุปบทความ และร่างบทที่ 2 แบบตรวจสอบได้', price: 0, pages: '25 prompts', icon: 'research', views: 770, originalPrice: 199 },
  { id: 'p06', type: 'code', title: 'ชุดโค้ด Dashboard จาก Google Sheets', summary: 'Apps Script และเทมเพลตแดชบอร์ดที่ดึงข้อมูลจากชีตอัตโนมัติ ปรับใช้กับหน่วยงานได้', price: 490, pages: '1 โปรเจกต์', icon: 'build', views: 450 },
  { id: 'p07', type: 'code', title: 'ชุดโค้ด LINE แจ้งเตือนอัตโนมัติ', summary: 'ส่งแจ้งเตือนจากฟอร์มหรือชีตเข้า LINE กลุ่ม พร้อมคู่มือติดตั้งทีละขั้น', price: 390, pages: '1 โปรเจกต์', icon: 'flow', views: 520 },
  { id: 'p08', type: 'ebook', title: 'ทำคลิปสอนด้วย AI ใน 1 วัน', summary: 'ตั้งแต่เขียนบท ทำเสียงบรรยาย จนตัดต่อคลิปสั้นสำหรับบทเรียนออนไลน์', price: 250, pages: '72 หน้า', icon: 'media', views: 690 },
]

export function findProduct(id: string) {
  return DIGITAL_PRODUCTS.find((p) => p.id === id)
}
