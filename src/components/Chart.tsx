import { useLayoutEffect, useRef, useState } from 'react'
import { J, R } from '@/lib/format'

export interface Series {
  n: string
  d: number[]
}

const CS = ['var(--p)', 'var(--g)', 'var(--w)']

/** Grafik SVG (geometri sama dengan versi asli) + animasi garis/batang/titik. */
export function Chart({ lb, ser, type = 'line' }: { lb: string[]; ser: Series[]; type?: 'line' | 'bar' }) {
  // Bila kartu grafik sempit (ponsel/tablet), kanvas dibuat lebih sempit agar teks sumbu tetap terbaca
  const box = useRef<HTMLDivElement>(null)
  const [cw, setCw] = useState(0)
  useLayoutEffect(() => {
    const el = box.current
    if (!el) return
    setCw(el.clientWidth)
    const ro = new ResizeObserver(([e]) => setCw(e.contentRect.width))
    ro.observe(el)
    return () => ro.disconnect()
  }, [])
  const narrow = cw > 0 && cw < 380
  const W = narrow ? 330 : 440,
    H = narrow ? 200 : 180,
    fs = narrow ? 10 : 9,
    p = 28,
    n = lb.length,
    all = ser.flatMap((s) => s.d),
    mx = Math.max(...all, 1) * 1.1,
    mn = type == 'bar' ? 0 : Math.min(...all) * 0.9,
    Y = (v: number) => H - 24 - ((v - mn) / (mx - mn || 1)) * (H - 44),
    gw = (W - p - 8) / n,
    fm = (v: number) => (mx < 1e5 ? Math.round(v).toLocaleString('id-ID') : R(v))

  return (
    <div ref={box}>
      <svg viewBox={`0 0 ${W} ${H}`} width="100%" role="img" aria-label="Grafik">
        {[0, 0.5, 1].map((f) => {
          const y = H - 24 - f * (H - 44)
          return (
            <g key={f}>
              <line x1={p} x2={W - 8} y1={y} y2={y} stroke="var(--ln)" />
              <text x="2" y={y + 3} fontSize={fs} fill="var(--mut)">
                {J(mn + (mx - mn) * f)}
              </text>
            </g>
          )
        })}
        {lb.map((l, i) => (
          <text key={i} x={p + gw * (i + 0.5)} y={H - 8} fontSize={fs} textAnchor="middle" fill="var(--mut)">
            {l}
          </text>
        ))}
        {ser.map((s, j) =>
          type == 'bar' ? (
            <g key={j}>
              {s.d.map((v, i) => {
                const bw = gw / (ser.length + 1)
                return (
                  <rect
                    key={i}
                    className="cb"
                    style={{ animationDelay: `${(0.25 + i * 0.07 + j * 0.04).toFixed(2)}s` }}
                    x={p + gw * i + bw * (j + 0.5)}
                    y={Y(v)}
                    width={bw}
                    height={H - 24 - Y(v)}
                    rx="3"
                    fill={CS[j]}
                  >
                    <title>{`${lb[i]} · ${s.n}: ${fm(v)}`}</title>
                  </rect>
                )
              })}
            </g>
          ) : (
            <g key={j}>
              <polyline
                className="cl"
                pathLength={1}
                style={{ animationDelay: `${(0.25 + j * 0.15).toFixed(2)}s` }}
                fill="none"
                stroke={CS[j]}
                strokeWidth="2.5"
                strokeLinejoin="round"
                strokeLinecap="round"
                points={s.d.map((v, i) => p + gw * (i + 0.5) + ',' + Y(v)).join(' ')}
              />
              {s.d.map((v, i) => (
                <circle
                  key={i}
                  className="cd"
                  style={{ animationDelay: `${(0.35 + i * 0.12).toFixed(2)}s` }}
                  cx={p + gw * (i + 0.5)}
                  cy={Y(v)}
                  r="3"
                  fill={CS[j]}
                >
                  <title>{`${lb[i]} · ${s.n}: ${fm(v)}`}</title>
                </circle>
              ))}
            </g>
          ),
        )}
      </svg>
      <div className="row mut">
        {ser.map((s, j) => (
          <span key={j}>
            <span style={{ color: CS[j] }}>●</span> {s.n}
          </span>
        ))}
      </div>
    </div>
  )
}
