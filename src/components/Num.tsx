import { useEffect, useRef, useState } from 'react'
import { cl, J, R } from '@/lib/format'
import { reducedMotion } from '@/lib/motion'

/** Durasi animasi hitung dari 0 saat halaman dibuka (ms). Samakan dengan CSS .sring & .bar i. */
export const COUNT_MS = 5000
/** Durasi saat nilai berubah (mis. slider simulasi digeser). */
const UPDATE_MS = 500

type Fmt = 'r' | 'p' | 'i' | 'j'
const fmt = (v: number, f: Fmt) => {
  if (f == 'j') return J(Math.abs(v) < 5e4 ? 0 : v) // hindari "-0,0 jt"
  const w = Math.round(v) + 0 // hindari "-0"
  return f == 'r' ? R(w) : f == 'p' ? w + '%' : String(w)
}

/**
 * Angka yang menghitung naik dari 0 ke nilainya (5 detik) saat halaman dibuka,
 * lalu beranimasi singkat setiap kali nilainya berubah.
 * f: 'r' Rupiah · 'p' persen · 'j' juta (jt) · 'i' bilangan bulat
 */
export function Num({ value, f = 'i', svg = false, delay }: { value: number; f?: Fmt; svg?: boolean; delay?: number }) {
  const el = useRef<Element | null>(null)
  const [v, setV] = useState(() => (reducedMotion() ? value : 0))
  const shown = useRef(v)
  const started = useRef(false)

  useEffect(() => {
    if (reducedMotion()) {
      shown.current = value
      setV(value)
      return
    }
    const from = shown.current
    const first = !started.current
    const host = el.current?.closest('.rv') as HTMLElement | null
    const wait = first ? (delay ?? 150 + (host ? +host.style.getPropertyValue('--i') || 0 : 0) * 55) : 0
    const dur = first ? COUNT_MS : UPDATE_MS
    const t0 = performance.now() + wait
    let raf = 0
    const step = (t: number) => {
      started.current = true
      const k = cl((t - t0) / dur, 0, 1)
      const x = from + (value - from) * (1 - Math.pow(1 - k, 3)) // ease-out cubic
      shown.current = x
      setV(x)
      if (k < 1) raf = requestAnimationFrame(step)
    }
    raf = requestAnimationFrame(step)
    return () => cancelAnimationFrame(raf)
  }, [value])

  const ref = (n: Element | null) => {
    el.current = n
  }
  return svg ? (
    <tspan ref={ref}>{fmt(v, f)}</tspan>
  ) : (
    <span ref={ref} className="num">
      {fmt(v, f)}
    </span>
  )
}
