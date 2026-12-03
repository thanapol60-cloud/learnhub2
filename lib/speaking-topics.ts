// หัวข้อบรรยาย (/topics) และกลุ่มผู้จัด (/for/[audience])
//
// โครงหน้าแบบเดียวกับเว็บวิทยากรทั่วไป: หัวข้อ → หลักสูตรที่เกี่ยวข้อง, กลุ่มผู้จัด → โจทย์ที่ช่วยได้
// จำนวนครั้งที่เคยจัดเป็นตัวเลขตัวอย่างสำหรับงานนำเสนอ

import type { PortfolioCategory } from './portfolio'

export interface Topic {
  slug: string
  title: string
  english: string
  summary: string
  /** จำนวนครั้งที่เคยจัด (ตัวอย่าง) */
  sessions: number
  /** slug ใน lib/training-programs.ts */
  program: string
  /** ชื่อไอคอนใน TopicIcon */
  icon: 'spark' | 'flow' | 'build' | 'office' | 'teach' | 'research' | 'chart' | 'media' | 'shield'
  points: string[]
}

export const TOPICS: Topic[] = [
  {
    slug: 'ai-for-work',
    title: 'AI ช่วยงานประจำวัน',
    english: 'AI for Everyday Work',
    summary: 'ลดเวลางานเอกสาร สรุปประชุม และร่างข้อความ ให้ทุกตำแหน่งใช้ได้ตั้งแต่วันแรก',
    sessions: 64,
    program: 'ai-power-up-for-work',
    icon: 'spark',
    points: ['สั่งงาน AI ให้ได้ผลตรงความต้องการ', 'ตรวจผลลัพธ์ก่อนใช้จริง', 'กติกาการใช้ข้อมูลของหน่วยงาน'],
  },
  {
    slug: 'automation',
    title: 'ระบบงานอัตโนมัติ',
    english: 'Workflow Automation',
    summary: 'ต่อขั้นตอนงานซ้ำ ๆ ให้ทำงานเอง และให้ AI ช่วยคัดแยกหรือร่างคำตอบ',
    sessions: 12,
    program: 'ai-agent-automation-workshop',
    icon: 'flow',
    points: ['เลือกงานที่คุ้มค่าจะทำอัตโนมัติ', 'ออกแบบขั้นตอนก่อนลงมือ', 'ทดสอบและดูแลระบบ'],
  },
  {
    slug: 'ai-builder',
    title: 'สร้างแบบทดสอบและสื่อด้วย AI',
    english: 'Build Quizzes & Learning Tools',
    summary: 'สร้างแบบทดสอบ ระบบวัดระดับ และสื่อการเรียนแบบโต้ตอบ โดยไม่ต้องเขียนโปรแกรมเอง',
    sessions: 9,
    program: 'ai-for-educators',
    icon: 'build',
    points: ['ออกข้อสอบตามระดับ', 'ทำแบบทดสอบออนไลน์', 'อ่านผลและจัดกลุ่มผู้เรียน'],
  },
  {
    slug: 'copilot-gemini',
    title: 'AI ในโปรแกรมสำนักงาน',
    english: 'Copilot & Gemini at Work',
    summary: 'ใช้ผู้ช่วย AI ในชุดโปรแกรมที่หน่วยงานมีอยู่แล้ว และจัดคลังความรู้ของทีม',
    sessions: 15,
    program: 'copilot-gemini-for-organizations',
    icon: 'office',
    points: ['เอกสาร ตารางคำนวณ และอีเมล', 'สรุปการประชุม', 'คลังความรู้จากเอกสารภายใน'],
  },
  {
    slug: 'teachers',
    title: 'AI สำหรับครูและการวัดผล',
    english: 'AI for Teachers',
    summary: 'เตรียมการสอน ออกข้อสอบ และใช้ผลวัดระดับจัดการเรียนการสอนให้ตรงผู้เรียน',
    sessions: 48,
    program: 'ai-for-educators',
    icon: 'teach',
    points: ['แผนการสอนและใบงาน', 'ข้อสอบแนวสถานการณ์', 'การวัดระดับแบบปรับความยาก'],
  },
  {
    slug: 'research',
    title: 'AI เพื่องานวิจัย',
    english: 'AI for Research',
    summary: 'ค้น อ่าน และจัดระบบงานวิจัยโดยตรวจแหล่งอ้างอิงได้ทุกครั้ง',
    sessions: 11,
    program: 'ai-for-research',
    icon: 'research',
    points: ['ค้นและคัดกรองงานวิจัย', 'สรุปพร้อมอ้างอิง', 'จริยธรรมการใช้ AI'],
  },
  {
    slug: 'dashboard',
    title: 'แดชบอร์ดและข้อมูล',
    english: 'Dashboards & Data',
    summary: 'เปลี่ยนตารางข้อมูลของหน่วยงานเป็นแดชบอร์ดที่ใช้ตัดสินใจได้',
    sessions: 21,
    program: 'ai-dashboard-in-1-day',
    icon: 'chart',
    points: ['เตรียมข้อมูล', 'เลือกกราฟตามคำถาม', 'แดชบอร์ดต้นแบบ'],
  },
  {
    slug: 'media',
    title: 'สื่อและคอนเทนต์ด้วย AI',
    english: 'AI for Media & Content',
    summary: 'ทำภาพ คลิปสั้น และข้อความประชาสัมพันธ์ได้เอง โดยคุมโทนของหน่วยงาน',
    sessions: 24,
    program: 'ai-content-clip-creator',
    icon: 'media',
    points: ['วางแผนคอนเทนต์', 'ภาพและคลิปสั้น', 'ตรวจลิขสิทธิ์ก่อนเผยแพร่'],
  },
  {
    slug: 'safety',
    title: 'AI สำหรับงานความปลอดภัย',
    english: 'AI for Workplace Safety',
    summary: 'ทำสื่อรณรงค์และรายงานความปลอดภัยให้พนักงานหน้างานเข้าใจง่าย',
    sessions: 8,
    program: 'ai-for-safety',
    icon: 'shield',
    points: ['สื่อรณรงค์', 'รายงานและบันทึกเหตุการณ์', 'สื่อสารหลายภาษา'],
  },
]

export function findTopic(slug: string) {
  return TOPICS.find((t) => t.slug === slug)
}

export interface Audience {
  slug: string
  label: string
  title: string
  intro: string
  /** หมวดผลงานที่นับเป็นกลุ่มนี้ */
  categories: PortfolioCategory[]
  problems: string[]
  topics: string[]
}

export const AUDIENCES: Audience[] = [
  {
    slug: 'government',
    label: 'หน่วยงานภาครัฐ',
    title: 'อบรมสำหรับหน่วยงานภาครัฐ',
    intro: 'อบรมบุคลากรภาครัฐให้ใช้ AI กับงานเอกสาร งานข้อมูล และงานสื่อสารของหน่วยงาน พร้อมแนวทางใช้ข้อมูลราชการอย่างระมัดระวัง',
    categories: ['government'],
    problems: ['ลดเวลางานหนังสือและสรุปรายงาน', 'ทำสื่อประชาสัมพันธ์ของหน่วยงานได้เอง', 'ทำแดชบอร์ดเพื่อการตัดสินใจ', 'เตรียมวิทยากรภายในเพื่อขยายผล'],
    topics: ['ai-for-work', 'copilot-gemini', 'media', 'dashboard'],
  },
  {
    slug: 'support-staff',
    label: 'บุคลากรสายสนับสนุน',
    title: 'อบรมสำหรับบุคลากรสายสนับสนุน',
    intro: 'สำหรับงานธุรการ การเงิน บุคคล และงานบริการ ที่มีเอกสารและงานซ้ำจำนวนมาก เน้นฝึกกับงานจริงของแต่ละฝ่าย',
    categories: ['government', 'university'],
    problems: ['ร่างหนังสือและอีเมลได้เร็วขึ้น', 'สรุปข้อมูลจากตารางหลายแหล่ง', 'ทำงานซ้ำให้เป็นอัตโนมัติ', 'ตอบคำถามที่พบบ่อยของผู้รับบริการ'],
    topics: ['ai-for-work', 'automation', 'copilot-gemini'],
  },
  {
    slug: 'corporate',
    label: 'องค์กรเอกชน',
    title: 'อบรมสำหรับบริษัทและองค์กรเอกชน',
    intro: 'ออกแบบหลักสูตรตามเป้าหมายธุรกิจ ตั้งแต่ปูพื้นทั้งองค์กรไปจนถึงเวิร์กช็อปสร้างระบบงานจริงของแต่ละทีม',
    categories: ['corporate'],
    problems: ['เพิ่มผลงานต่อคนโดยไม่เพิ่มคน', 'ระบบตอบลูกค้าและคัดแยกงาน', 'รายงานยอดขายและแดชบอร์ด', 'คอนเทนต์การตลาด'],
    topics: ['ai-for-work', 'automation', 'dashboard', 'media'],
  },
  {
    slug: 'university',
    label: 'มหาวิทยาลัย',
    title: 'อบรมสำหรับมหาวิทยาลัยและสถาบันอุดมศึกษา',
    intro: 'สำหรับอาจารย์ นักวิจัย นักศึกษา และบุคลากร ทั้งด้านการสอน การวิจัย และการวัดระดับนักศึกษาใหม่',
    categories: ['university'],
    problems: ['วัดระดับภาษาอังกฤษนักศึกษาใหม่', 'ใช้ AI กับงานวิจัยอย่างมีจริยธรรม', 'ออกแบบรายวิชาที่ใช้ AI', 'ลดงานเอกสารของบุคลากร'],
    topics: ['research', 'teachers', 'ai-builder', 'ai-for-work'],
  },
  {
    slug: 'schools',
    label: 'โรงเรียน',
    title: 'อบรมสำหรับโรงเรียนและเขตพื้นที่การศึกษา',
    intro: 'สำหรับครูและผู้บริหารสถานศึกษา เน้นการวัดระดับผู้เรียน การออกข้อสอบ และการทำสื่อการสอน',
    categories: ['school'],
    problems: ['วัดระดับนักเรียนก่อนจัดกลุ่มสอนเสริม', 'ออกข้อสอบแนวสถานการณ์', 'ทำสื่อและเกมการเรียนรู้', 'ลดเวลางานเอกสารของครู'],
    topics: ['teachers', 'ai-builder', 'media'],
  },
]

export function findAudience(slug: string) {
  return AUDIENCES.find((a) => a.slug === slug)
}
