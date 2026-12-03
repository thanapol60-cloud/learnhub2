'use client'

import { useEffect, useState } from 'react'
import type { AcademyCourse } from '@/components/academy-course-card'

export interface MyEnrollment {
  id: string
  courseId: string
  status: string
  progress: number
  amount: number
  paymentRef: string | null
  enrolledAt: string
  course: { id: string; title: string; minCefrLevel: string; price: number; instructorName: string | null }
}

/** คอร์สทั้งหมดในรูปแบบการ์ด */
export function useAcademyCourses() {
  const [courses, setCourses] = useState<AcademyCourse[] | null>(null)
  useEffect(() => {
    fetch('/api/academy/courses')
      .then((r) => (r.ok ? r.json() : { courses: [] }))
      .then((d) => setCourses(d.courses ?? []))
      .catch(() => setCourses([]))
  }, [])
  return courses
}

/** การลงทะเบียนของผู้ใช้ — signedIn=false เมื่อยังไม่ได้เข้าสู่ระบบ */
export function useMyEnrollments() {
  const [state, setState] = useState<{ loading: boolean; signedIn: boolean; items: MyEnrollment[] }>({
    loading: true,
    signedIn: false,
    items: [],
  })
  useEffect(() => {
    fetch('/api/enrollments')
      .then(async (r) => {
        if (r.status === 401) return setState({ loading: false, signedIn: false, items: [] })
        const d = r.ok ? await r.json() : { enrollments: [] }
        setState({ loading: false, signedIn: true, items: d.enrollments ?? [] })
      })
      .catch(() => setState({ loading: false, signedIn: false, items: [] }))
  }, [])
  return state
}
