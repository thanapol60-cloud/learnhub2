import { redirect } from 'next/navigation'

// รายการคอร์สย้ายไปอยู่ที่ Academy แล้ว — ลิงก์เดิมยังพาไปถูกที่
export default function CoursesRedirect() {
  redirect('/academy/courses')
}
