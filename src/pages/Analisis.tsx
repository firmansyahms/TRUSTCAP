import { calc, insights } from '@/lib/analytics'
import { avg, cl, cv, ml, slope } from '@/lib/format'
import { useStore } from '@/lib/store'
import { Chart } from '@/components/Chart'
import { Empty, insightLabel } from '@/components/Common'
import { Num } from '@/components/Num'

export default function Analisis() {
  const S = useStore()
  const c = calc(S)
  if (!c)
    return (
      <>
        <h2>Analisis Keuangan</h2>
        <Empty text="Data Belum Cukup: minimal 3 bulan data transaksi." />
      </>
    )
  const L = S.tx.map((x) => ml(x.m)),
    N = c.N,
    cvN = cv(N),
    mi = c.I.indexOf(Math.max(...c.I)),
    lo = c.I.indexOf(Math.min(...c.I)),
    sl = slope(c.I)
  const rk = c.ratio < 0.7 ? ['ok', 'Sehat'] : c.ratio < 0.85 ? ['wn', 'Waspada'] : ['rk', 'Berisiko']

  return (
    <>
      <h2>Cash Flow Intelligence</h2>
      <div className="grid">
        <div className="card stat">
          <span className="mut">Pemasukan</span>
          <b>
            <Num value={c.ti} f="r" />
          </b>
        </div>
        <div className="card stat">
          <span className="mut">Pengeluaran</span>
          <b>
            <Num value={c.to} f="r" />
          </b>
        </div>
        <div className="card stat">
          <span className="mut">Arus kas bersih</span>
          <b>
            <Num value={c.ti - c.to} f="r" />
          </b>
        </div>
        <div className="card stat">
          <span className="mut">Rasio pengeluaran/pemasukan</span>
          <b>
            <Num value={c.ratio * 100} f="p" />
          </b>
          <span className={'bd ' + rk[0]}>{rk[1]}</span>
        </div>
      </div>
      <div className="grid">
        <div className="card">
          <h3>Pemasukan dan pengeluaran</h3>
          <Chart
            lb={L}
            ser={[
              { n: 'Pemasukan', d: c.I },
              { n: 'Pengeluaran', d: c.O },
            ]}
            type="bar"
          />
        </div>
        <div className="card">
          <h3>Tren arus kas bersih</h3>
          <Chart lb={L} ser={[{ n: 'Arus kas bersih', d: c.I.map((v, i) => v - c.O[i]) }]} />
        </div>
      </div>
      <div className="card">
        <h3>Insight otomatis</h3>
        {insights(S).map((i, k) => (
          <p key={k}>
            <span className={'bd ' + i[0]}>{insightLabel(i[0])}</span> {i[1]}
          </p>
        ))}
      </div>
      <h2>Digital Business Footprint</h2>
      <div className="grid">
        <div className="card stat">
          <span className="mut">Frekuensi transaksi</span>
          <b>
            <Num value={avg(N)} />
            /bulan
          </b>
        </div>
        <div className="card stat">
          <span className="mut">Konsistensi transaksi</span>
          <b>
            <Num value={cl(100 - cvN * 300)} f="p" />
          </b>
        </div>
        <div className="card stat">
          <span className="mut">Pola pemasukan</span>
          <b>{L[mi]} tertinggi</b>
          <span className="mut">Terendah: {L[lo]}</span>
        </div>
        <div className="card stat">
          <span className="mut">Tren penjualan</span>
          <b>{sl > 0 ? 'Naik' : 'Turun'}</b>
          <span className="mut">
            <Num value={sl} f="j" />
            /bulan
          </span>
        </div>
      </div>
      <div className="card">
        <h3>Aktivitas usaha</h3>
        <Chart lb={L} ser={[{ n: 'Jumlah transaksi', d: N }]} />
      </div>
    </>
  )
}
