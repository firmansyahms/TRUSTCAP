// Port dari Magic UI "Animated Theme Toggler" (circular reveal via View Transitions API),
// disesuaikan dengan atribut data-theme TRUSTCAP + ikon matahari/bulan yang bertransformasi.
import { useCallback, useEffect, useRef, useState, type ComponentPropsWithoutRef } from 'react'
import { flushSync } from 'react-dom'
import { cn } from '@/lib/utils'
import { reducedMotion } from '@/lib/motion'

const KEY = 'trustcap_theme'
type Theme = 'light' | 'dark'
type VTDocument = Document & { startViewTransition?: (cb: () => void) => { ready: Promise<void> } }

const currentTheme = (): Theme => (document.documentElement.dataset.theme === 'dark' ? 'dark' : 'light')

interface Props extends ComponentPropsWithoutRef<'button'> {
  duration?: number
}

export function AnimatedThemeToggler({ className, duration = 700, ...props }: Props) {
  const [isDark, setIsDark] = useState(() => currentTheme() === 'dark')
  const buttonRef = useRef<HTMLButtonElement>(null)

  useEffect(() => {
    const root = document.documentElement
    const sync = () => setIsDark(currentTheme() === 'dark')
    const observer = new MutationObserver(sync)
    observer.observe(root, { attributes: true, attributeFilter: ['data-theme'] })

    // Ikuti tema sistem selama pengguna belum memilih sendiri
    const mq = matchMedia('(prefers-color-scheme: dark)')
    const onSystem = (e: MediaQueryListEvent) => {
      let saved: string | null = null
      try {
        saved = localStorage.getItem(KEY)
      } catch {
        /* abaikan */
      }
      if (!saved) root.dataset.theme = e.matches ? 'dark' : 'light'
    }
    mq.addEventListener('change', onSystem)
    return () => {
      observer.disconnect()
      mq.removeEventListener('change', onSystem)
    }
  }, [])

  const toggleTheme = useCallback(() => {
    const btn = buttonRef.current
    if (!btn) return
    const root = document.documentElement
    const next: Theme = isDark ? 'light' : 'dark'
    const apply = () => {
      flushSync(() => setIsDark(next === 'dark'))
      root.dataset.theme = next
      try {
        localStorage.setItem(KEY, next)
      } catch {
        /* abaikan */
      }
    }

    const doc = document as VTDocument
    if (reducedMotion()) return apply()
    if (!doc.startViewTransition) {
      // Fallback: transisi warna halus untuk browser tanpa View Transitions
      root.classList.add('theme-fade')
      apply()
      window.setTimeout(() => root.classList.remove('theme-fade'), 500)
      return
    }

    const { top, left, width, height } = btn.getBoundingClientRect()
    const x = left + width / 2
    const y = top + height / 2
    const maxRadius = Math.hypot(Math.max(x, innerWidth - x), Math.max(y, innerHeight - y))

    doc
      .startViewTransition(apply)
      .ready.then(() => {
        root.animate(
          { clipPath: [`circle(0px at ${x}px ${y}px)`, `circle(${maxRadius}px at ${x}px ${y}px)`] },
          { duration, easing: 'cubic-bezier(.4,0,.2,1)', pseudoElement: '::view-transition-new(root)' },
        )
      })
      .catch(() => {})
  }, [isDark, duration])

  const label = isDark ? 'Ganti ke mode terang' : 'Ganti ke mode gelap'

  return (
    <button ref={buttonRef} type="button" onClick={toggleTheme} title={label} className={cn('tt', className)} {...props}>
      <svg viewBox="0 0 24 24" width="22" height="22" aria-hidden="true">
        <mask id="tt-mask">
          <rect width="24" height="24" fill="#fff" />
          <circle className="bite" cx="17" cy="7" r="6" fill="#000" />
        </mask>
        <g mask="url(#tt-mask)">
          <circle className="core" cx="12" cy="12" r="5" fill="currentColor" />
        </g>
        <g className="rays" stroke="currentColor" strokeWidth="2" strokeLinecap="round">
          <line x1="12" y1="1.5" x2="12" y2="3.5" />
          <line x1="12" y1="20.5" x2="12" y2="22.5" />
          <line x1="1.5" y1="12" x2="3.5" y2="12" />
          <line x1="20.5" y1="12" x2="22.5" y2="12" />
          <line x1="4.6" y1="4.6" x2="6" y2="6" />
          <line x1="18" y1="18" x2="19.4" y2="19.4" />
          <line x1="4.6" y1="19.4" x2="6" y2="18" />
          <line x1="18" y1="6" x2="19.4" y2="4.6" />
        </g>
      </svg>
      <span className="sr-only">{label}</span>
    </button>
  )
}
