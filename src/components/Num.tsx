import { useEffect, useRef, useState } from 'react'
import { cl, R } from '@/lib/format'
import { reducedMotion } from '@/lib/motion'

type Fmt = 'r' | 'p' | 'i'
const fmt = (v: number, f: Fmt) => {
  const w = Math.round(v) + 0 // hindari "-0"
  return f == 'r' ? R(w) : f == 'p' ? w + '%' : String(w)
}

/** Angka yang menghitung naik (count-up) saat tampil dan beranimasi saat nilainya berubah. */
export function Num({ value, f = 'i', svg = false }: { value: number; f?: Fmt; svg?: boolean }) {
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
    const delay = first ? 150 + (host ? +host.style.getPropertyValue('--i') || 0 : 0) * 55 : 0
    const dur = first ? 1100 : 500
    const t0 = performance.now() + delay
    let raf = 0
    const step = (t: number) => {
      started.current = true
      const k = cl((t - t0) / dur, 0, 1)
      const x = from + (value - from) * (1 - Math.pow(1 - k, 3))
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
