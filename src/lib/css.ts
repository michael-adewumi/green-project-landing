import type { CSSProperties } from 'react'

/** Turns "font-weight:700;letter-spacing:.08em" into a React style object. */
export function css(s: string): CSSProperties {
  const o: Record<string, string> = {}
  s.split(';').forEach((p) => {
    const i = p.indexOf(':')
    if (i < 0) return
    const k = p.slice(0, i).trim().replace(/-([a-z])/g, (_, c: string) => c.toUpperCase())
    o[k] = p.slice(i + 1).trim()
  })
  return o as CSSProperties
}
