'use client'

import { useCallback, useEffect, useState } from 'react'

/**
 * ตะกร้าและรายการโปรดของ Academy เก็บในเบราว์เซอร์ (localStorage)
 * ไม่ต้องเข้าสู่ระบบก็ใช้ได้ — การชำระเงินจริงยังผ่าน /enroll ทีละคอร์สเหมือนเดิม
 */
export type LocalListKey = 'academy-cart' | 'academy-favs'

const EVENT = 'academy-local-change'

function read(key: LocalListKey): string[] {
  try {
    const raw = localStorage.getItem(key)
    const parsed = raw ? JSON.parse(raw) : []
    return Array.isArray(parsed) ? parsed.filter((v) => typeof v === 'string') : []
  } catch {
    return []
  }
}

function write(key: LocalListKey, ids: string[]) {
  try {
    localStorage.setItem(key, JSON.stringify(ids))
  } catch {
    // โหมดส่วนตัวบางเบราว์เซอร์เขียนไม่ได้ — ปล่อยผ่าน
  }
  window.dispatchEvent(new CustomEvent(EVENT, { detail: key }))
}

export function useLocalList(key: LocalListKey) {
  const [ids, setIds] = useState<string[]>([])
  const [ready, setReady] = useState(false)

  useEffect(() => {
    const sync = () => setIds(read(key))
    sync()
    setReady(true)
    const onChange = (e: Event) => {
      if ((e as CustomEvent).detail === key) sync()
    }
    const onStorage = (e: StorageEvent) => {
      if (e.key === key) sync()
    }
    window.addEventListener(EVENT, onChange)
    window.addEventListener('storage', onStorage)
    return () => {
      window.removeEventListener(EVENT, onChange)
      window.removeEventListener('storage', onStorage)
    }
  }, [key])

  const toggle = useCallback(
    (id: string) => {
      const current = read(key)
      write(key, current.includes(id) ? current.filter((v) => v !== id) : [...current, id])
    },
    [key]
  )
  const add = useCallback(
    (id: string) => {
      const current = read(key)
      if (!current.includes(id)) write(key, [...current, id])
    },
    [key]
  )
  const remove = useCallback((id: string) => write(key, read(key).filter((v) => v !== id)), [key])

  const clear = useCallback(() => write(key, []), [key])

  return { ids, ready, has: (id: string) => ids.includes(id), toggle, add, remove, clear }
}
