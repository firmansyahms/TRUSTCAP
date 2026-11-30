import { useEffect, useLayoutEffect, useRef, useState, type ReactNode } from 'react'
import { closeModal, registerModal, registerToast } from '@/lib/ui'
import { reducedMotion } from '@/lib/motion'

export function Toast() {
  const [s, setS] = useState<{ t: string; k: number; out: boolean } | null>(null)
  const el = useRef<HTMLDivElement>(null)
  const timers = useRef<number[]>([])

  useEffect(() => {
    registerToast((t, ms) => {
      timers.current.forEach(clearTimeout)
      setS({ t, k: Date.now() + Math.random(), out: false })
      timers.current = [
        window.setTimeout(() => {
          setS((p) => p && { ...p, out: true })
          timers.current.push(window.setTimeout(() => setS(null), 250))
        }, ms),
      ]
    })
    return () => registerToast(null)
  }, [])

  // Ulangi animasi masuk setiap kali toast baru muncul
  useLayoutEffect(() => {
    const e = el.current
    if (!e || !s || s.out) return
    e.style.animation = 'none'
    void e.offsetWidth
    e.style.animation = ''
  }, [s?.k])

  return (
    <div id="toast" ref={el} role="status" className={s?.out ? 'out' : undefined} style={{ display: s ? 'block' : 'none' }}>
      {s?.t}
    </div>
  )
}

export function Modal() {
  const [node, setNode] = useState<ReactNode>(null)
  const [out, setOut] = useState(false)
  const timer = useRef<number>()

  useEffect(() => {
    registerModal({
      open: (n) => {
        clearTimeout(timer.current)
        setOut(false)
        setNode(n)
      },
      close: () => {
        if (reducedMotion()) return setNode(null)
        setOut(true)
        clearTimeout(timer.current)
        timer.current = window.setTimeout(() => {
          setNode(null)
          setOut(false)
        }, 200)
      },
    })
    return () => registerModal(null)
  }, [])

  useEffect(() => {
    if (!node) return
    const onKey = (e: KeyboardEvent) => {
      if (e.key == 'Escape') closeModal()
    }
    addEventListener('keydown', onKey)
    return () => removeEventListener('keydown', onKey)
  }, [node])

  return (
    <div
      id="modal"
      className={out ? 'out' : undefined}
      style={{ display: node ? 'grid' : 'none' }}
      onClick={(e) => {
        if (e.target === e.currentTarget) closeModal()
      }}
    >
      {node && (
        <div className="card" role="dialog">
          {node}
          <div className="row" style={{ marginTop: 12 }}>
            <button className="btn s" onClick={closeModal}>
              Tutup
            </button>
          </div>
        </div>
      )}
    </div>
  )
}
