import { SUBJECTS, SUBJECT_KEYS, isSubjectKey } from './subjects'

/**
 * หมวดของคอร์ส = วิชาที่มีแบบวัดระดับ (english, math, science) + หมวดคอร์สล้วนที่ไม่มีแบบวัดระดับ
 * หมวด ai ใช้ระดับของตัวเอง (พื้นฐาน/ประยุกต์/ขั้นสูง) และไม่ผูกกับคำถามหรือ SubjectProgress
 */
export const COURSE_ONLY_CATEGORIES = {
  ai: { name: 'AI และเทคโนโลยี', shortName: 'AI', levels: ['พื้นฐาน', 'ประยุกต์', 'ขั้นสูง'] },
} as const

export type CourseOnlyKey = keyof typeof COURSE_ONLY_CATEGORIES
export const COURSE_SUBJECT_KEYS: string[] = ['ai', ...SUBJECT_KEYS]

export function isCourseOnlyKey(value: unknown): value is CourseOnlyKey {
  return typeof value === 'string' && value in COURSE_ONLY_CATEGORIES
}

export function isCourseSubject(value: unknown): value is string {
  return isSubjectKey(value) || isCourseOnlyKey(value)
}

export function courseSubjectName(subject: string): string {
  if (isSubjectKey(subject)) return SUBJECTS[subject].name
  if (isCourseOnlyKey(subject)) return COURSE_ONLY_CATEGORIES[subject].name
  return subject
}

export function courseLevelsOf(subject: string): readonly string[] {
  if (isSubjectKey(subject)) return SUBJECTS[subject].levels
  if (isCourseOnlyKey(subject)) return COURSE_ONLY_CATEGORIES[subject].levels
  return []
}
