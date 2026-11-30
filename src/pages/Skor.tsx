import { Fragment, useState } from 'react'
import { calc, pred } from '@/lib/analytics'
import { now } from '@/lib/format'
import { update, useStore } from '@/lib/store'
import { toast } from '@/lib/ui'
import { Disclaimer, Spinner } from '@/components/Common'
import { Num } from '@/components/Num'

const CIRC = 339.3
const COL = { ok: 'var(--g)', pp: 'var(--p)', wn: 'var(--w)', rk: 'var(--r)' }

export default function Skor() {
  const S = useStore()
  const [busy, setBusy] = useState(false)
  const c = calc(S)
  const pr = pred(S)

  if (!c || !pr)
    return (
      <>
        <h2>Skor Kredit Alternatif</h2>
        <div className="card">
          <span className="bd wn">Data Belum Cukup</span>
          <p>Skor tidak ditampilkan agar tidak menyesatkan. Dibutuhkan profil usaha dan minimal 3 bulan data transaksi.</p>
          <a className="btn" href="#connect" style={{ textDecoration: 'none' }}>
            Lengkapi data
          </a>
        </div>
        <Disclaimer />
      </>
    )

  const col = COL[c.cat[1]],
    up = c.ind.filter((i) => i[2] >= 75),
    dn = c.ind.filter((i) => i[2] < 60),
    fix = c.ind.filter((i) => i[2] < 80).sort((a, b) => a[2] - b[2])

  const rescore = () => {
    setBusy(true)
    setTimeout(() => {
      update((s) => {
        s.hist.score.push({ t: now(), s: c.score, c: c.cat[0] })
      })
      toast('Skor dihitung ulang dan disimpan ke riwayat.')
      setBusy(false)
    }, 900)
  }

  const riskK = pr.risk == 'Tinggi' ? 'rk' : pr.risk == 'Sedang' ? 'wn' : 'ok'

  return (
    <>
      <h2>Skor Kredit Alternatif</h2>
      <div className="card row score-card" style={{ gap: 24 }}>
        <svg viewBox="0 0 130 130" width="150" role="img" aria-label={`Skor ${c.score} dari 100`}>
          <circle cx="65" cy="65" r="54" fill="none" stroke="var(--pl)" strokeWidth="12" />
          <circle
            className="sring"
            cx="65"
            cy="65"
            r="54"
            fill="none"
            stroke={col}
            strokeWidth="12"
            strokeLinecap="round"
            strokeDasharray={`${(c.score / 100) * CIRC} ${CIRC}`}
            transform="rotate(-90 65 65)"
          />
          <text x="65" y="72" textAnchor="middle" fontSize="30" fontWeight="800" fill="var(--ink)">
            <Num value={c.score} svg delay={200} />
          </text>
        </svg>
        <div>
          <span className={'bd ' + c.cat[1]}>{c.cat[0]}</span>
          <p className="mut">Skor 0–100 · 80+ Sangat Baik · 65–79 Baik · 50–64 Perlu Perhatian · di bawah 50 Risiko Tinggi</p>
          <button className="btn" disabled={busy} onClick={rescore}>
            {busy ? <Spinner text="Menghitung…" /> : 'Hitung ulang dan simpan'}
          </button>
        </div>
      </div>
      <div className="card">
        <h3>Rincian indikator</h3>
        {c.ind.map((i, k) => (
          <div key={i[0]}>
            <p>
              <b>{i[0]}</b> <span className="mut">(bobot {i[1]}%)</span>{' '}
              <b style={{ float: 'right' }}>
                <Num value={i[2]} delay={300 + k * 100} />
              </b>
            </p>
            <div className="bar">
              <i style={{ width: i[2] + '%', animationDelay: (300 + k * 100) / 1000 + 's' }}></i>
            </div>
          </div>
        ))}
        <p className="mut">Skor akhir = jumlah (skor indikator × bobot).</p>
      </div>
      <div className="grid">
        <div className="card">
          <h3>Faktor yang meningkatkan</h3>
          {up.length ? (
            up.map((i) => (
              <p key={i[0]}>
                <span className="bd ok">+</span> {i[0]} (<Num value={i[2]} />)
              </p>
            ))
          ) : (
            <p className="mut">Belum ada indikator di atas 75.</p>
          )}
        </div>
        <div className="card">
          <h3>Faktor yang menurunkan</h3>
          {dn.length ? (
            dn.map((i) => (
              <p key={i[0]}>
                <span className="bd rk">−</span> {i[0]} (<Num value={i[2]} />)
              </p>
            ))
          ) : (
            <p className="mut">Tidak ada indikator di bawah 60.</p>
          )}
        </div>
      </div>
      <div className="card">
        <h3>Rekomendasi perbaikan</h3>
        {fix.length ? (
          fix.map((i) => (
            <p key={i[0]}>
              • <b>{i[0]}:</b> {i[3]}
            </p>
          ))
        ) : (
          <p>Pertahankan performa saat ini.</p>
        )}
      </div>
      <h2>Business Stability Prediction</h2>
      <div className="card">
        <p>
          Risiko keuangan: <span className={'bd ' + riskK}>{pr.risk}</span>
        </p>
        <p>
          Proyeksi pendapatan 3 bulan:{' '}
          {pr.f.map((v, k) => (
            <Fragment key={k}>
              {k > 0 && ' → '}
              <Num value={v} f="j" />
            </Fragment>
          ))}{' '}
          ({pr.si >= 0 ? 'tren naik' : 'tren turun'})
        </p>
        <h3 style={{ marginTop: 12 }}>Peringatan dini dan tindakan</h3>
        {pr.w.map((w, k) => (
          <p key={k}>
            <span className={'bd ' + w[0]}>{w[0] == 'ok' ? 'Aman' : w[0] == 'wn' ? 'Waspada' : 'Risiko'}</span> {w[1]}
            <br />
            <span className="mut">Tindakan: {w[2]}</span>
          </p>
        ))}
        <p className="mut">Metode: regresi linear sederhana dan aturan ambang batas pada data historis. Bukan model machine learning terlatih.</p>
      </div>
      <Disclaimer />
    </>
  )
}
