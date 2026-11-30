import { calc, LEGAL_LV, maxP } from '@/lib/analytics'
import { PART } from '@/lib/data'
import { cl, J, now, R } from '@/lib/format'
import { update, useStore } from '@/lib/store'
import { openModal } from '@/lib/ui'
import type { Partner } from '@/lib/types'
import { Disclaimer, Empty } from '@/components/Common'

export default function Rekomendasi() {
  const S = useStore()
  const c = calc(S)
  if (!c || !S.prof)
    return (
      <>
        <h2>Financing Match</h2>
        <Empty text="Data Belum Cukup untuk mencocokkan pembiayaan." />
      </>
    )
  const p = S.prof,
    lv = LEGAL_LV[p.legal],
    cap = maxP(c.net * 0.3, 0.18 / 12, 12)

  const detail = (x: Partner) =>
    openModal(
      <>
        <h3>{x.n}</h3>
        <p>
          {x.t} · {x.j}
        </p>
        <p>
          Kisaran {R(x.a)} – {R(x.b)}, tenor {x.tn}
        </p>
        <p>
          <b>Persyaratan:</b> {x.r}
        </p>
        <p className="mut">Label mitra simulasi; bukan lembaga nyata. Persyaratan ilustratif.</p>
      </>,
    )

  const apply = (x: Partner) => {
    update((s) => {
      s.hist.sim.push({ t: now(), x: 'Pengajuan simulasi ke ' + x.n })
    })
    openModal(
      <>
        <h3>Pengajuan simulasi tercatat</h3>
        <p>
          Ini hanya simulasi: tidak ada data dikirim dan tidak ada dana disalurkan. Persetujuan pembiayaan nyata tetap menjadi
          kewenangan lembaga keuangan.
        </p>
      </>,
    )
  }

  return (
    <>
      <h2>Financing Match</h2>
      <p className="mut">
        Mitra berikut adalah label simulasi. Tidak ada klaim kerja sama dengan lembaga nyata. Kapasitas indikatif TRUSTCAP: sekitar{' '}
        <b>{R(cap)}</b> (tenor 12 bulan, cicilan ≤30% arus kas bersih).
      </p>
      {PART.map((x) => {
        let f = c.score >= x.s ? 60 + (c.score - x.s) * 1.5 : (c.score / x.s) * 50
        if (lv < x.l) f -= 20
        if (+p.years < x.y) f -= 15
        f = Math.round(cl(f, 5, 98))
        return (
          <div className="card" key={x.n}>
            <div className="row" style={{ justifyContent: 'space-between' }}>
              <h3>{x.n}</h3>
              <span className={'bd ' + (f >= 70 ? 'ok' : f >= 50 ? 'wn' : 'rk')}>Kesesuaian {f}%</span>
            </div>
            <p className="mut">
              {x.t} · {x.j}
            </p>
            <p>
              Kisaran: {J(x.a)} – {J(x.b)} · Tenor {x.tn}
            </p>
            <div className="row">
              <button className="btn s" onClick={() => detail(x)}>
                Lihat Detail
              </button>
              <button className="btn" onClick={() => apply(x)}>
                Ajukan melalui Mitra (Simulasi)
              </button>
            </div>
          </div>
        )
      })}
      <Disclaimer />
    </>
  )
}
