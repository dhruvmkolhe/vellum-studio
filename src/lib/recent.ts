import { useCallback, useEffect, useState } from 'react'

const KEY = 'dp:recent'
const EVENT = 'dp:recent-change'

function read(): string[] {
  try {
    const raw = localStorage.getItem(KEY)
    const v = raw ? JSON.parse(raw) : []
    return Array.isArray(v) ? v.filter((x) => typeof x === 'string') : []
  } catch {
    return []
  }
}

export function pushRecent(slug: string) {
  try {
    const next = [slug, ...read().filter((s) => s !== slug)].slice(0, 8)
    localStorage.setItem(KEY, JSON.stringify(next))
    window.dispatchEvent(new Event(EVENT))
  } catch {
    /* storage unavailable */
  }
}

export function useRecent() {
  const [recent, setRecent] = useState<string[]>(() => read())
  useEffect(() => {
    const on = () => setRecent(read())
    window.addEventListener(EVENT, on)
    window.addEventListener('storage', on)
    return () => {
      window.removeEventListener(EVENT, on)
      window.removeEventListener('storage', on)
    }
  }, [])
  const clear = useCallback(() => {
    try {
      localStorage.removeItem(KEY)
    } catch {
      /* ignore */
    }
    setRecent([])
  }, [])
  return { recent, clear }
}
