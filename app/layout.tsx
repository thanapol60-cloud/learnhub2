import type { Metadata, Viewport } from 'next'
import { Prompt } from 'next/font/google'
import './globals.css'
import { ChatWidget } from '@/components/chat-widget'

const prompt = Prompt({
  subsets: ['thai', 'latin'],
  weight: ['300', '400', '500', '600', '700'],
  display: 'swap',
  variable: '--font-prompt',
})

export const metadata: Metadata = {
  title: {
    default: 'LearnHub — วิทยากรและหลักสูตรอบรม พร้อมระบบวัดระดับ',
    template: '%s · LearnHub',
  },
  description:
    'แพลตฟอร์มวัดระดับแบบปรับความยากอัตโนมัติ 3 วิชา ภาษาอังกฤษตามกรอบ CEFR คณิตศาสตร์และวิทยาศาสตร์ตามเกณฑ์ 6 ระดับ พร้อมแนะนำคอร์สที่ตรงกับจุดที่ควรซ่อม',
}

export const viewport: Viewport = {
  width: 'device-width',
  initialScale: 1,
  themeColor: '#15110e',
}

export default function RootLayout({
  children,
}: {
  children: React.ReactNode
}) {
  return (
    <html
      lang="th"
      className={prompt.variable}
      style={{ ['--font-sans' as string]: 'var(--font-prompt)' }}
      suppressHydrationWarning
    >
      <head>
        {/* ตั้งโหมดก่อนแสดงผล ไม่ให้หน้าเว็บกะพริบเป็นสีผิดตอนโหลด */}
        <script
          dangerouslySetInnerHTML={{
            __html: "try{if(localStorage.getItem('theme')==='light')document.documentElement.classList.add('light')}catch(e){}",
          }}
        />
      </head>
      <body>
        {children}
        {/* ผู้ช่วยตอบคำถาม ซ่อนตัวเองในคอนโซลผู้ดูแลและหน้าทำข้อสอบ */}
        <ChatWidget />
      </body>
    </html>
  )
}
