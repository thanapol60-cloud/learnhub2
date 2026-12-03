import { prisma } from '@/lib/db'
import type { AcademyCourse } from '@/components/academy-course-card'

/** คอร์สทั้งหมดในรูปแบบที่การ์ด Academy ใช้ เรียงจากใหม่ไปเก่า */
export async function loadAcademyCourses(): Promise<AcademyCourse[]> {
  const rows = await prisma.course.findMany({
    orderBy: { createdAt: 'desc' },
    select: {
      id: true, title: true, description: true, subject: true, minCefrLevel: true,
      price: true, duration: true, isFocused: true,
      _count: { select: { enrollments: true, videos: true } },
    },
  })
  return rows.map(({ _count, ...c }) => ({ ...c, learners: _count.enrollments, lessons: _count.videos }))
}
