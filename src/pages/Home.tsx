import { calc, insights } from '@/lib/analytics'
import { ml } from '@/lib/format'
import { useStore } from '@/lib/store'
import { Chart } from '@/components/Chart'
import { Empty, insightLabel } from '@/components/Common'
import { Num } from '@/components/Num'

export default function Home() {
  const S = useStore()
  const user = S.user!
  if (!S.prof)
    return (
      <>
        <h2>Halo, {user.name}</h2>
        <Empty text="Lengkapi profil usaha untuk memulai." href="#onboard" />
      </>
    )
  const c = calc(S),
    p = S.prof,
    L = S.tx.map((x) => ml(x.m))

  return (
    <>
      <h2>Halo, {user.name.split(' ')[0]}!</h2>
      <p className="mut">
        Ringkasan {p.biz} · {p.type} · {p.loc} · {p.years} tahun · {p.emp} karyawan
      </p>
      {c ? (
        <>
          <div className="grid">
            <div className="card">
              <span className="mut">Skor kredit alternatif (simulasi)</span>
              <div className="stat">
                <b className="score-big">
                  <Num value={c.score} />
                  <small className="mut">/100</small>
                </b>
              </div>
              <span className={'bd ' + c.cat[1]}>{c.cat[0]}</span>
            </div>
            <div className="card stat">
              <span className="mut">Total pemasukan</span>
              <b>
                <Num value={c.ti} f="r" />
              </b>
              <span className="mut">
                <Num value={S.tx.length} /> bulan
              </span>
            </div>
            <div className="card stat">
              <span className="mut">Total pengeluaran</span>
              <b>
                <Num value={c.to} f="r" />
              </b>
            </div>
            <div className="card stat">
              <span className="mut">Arus kas bersih</span>
              <b style={{ color: c.ti >= c.to ? 'var(--g)' : 'var(--r)' }}>
                <Num value={c.ti - c.to} f="r" />
              </b>
            </div>
          </div>
          <div className="grid">
            <div className="card">
              <h3>Transaksi bulanan</h3>
              <Chart lb={L} ser={[{ n: 'Jumlah transaksi', d: c.N }]} />
            </div>
            <div className="card">
              <h3>Tren pertumbuhan usaha</h3>
              <Chart lb={L} ser={[{ n: 'Pemasukan', d: c.I }]} />
            </div>
          </div>
          <div className="card">
            <h3>Notifikasi dan rekomendasi</h3>
            {insights(S).map((i, k) => (
              <p key={k}>
                <span className={'bd ' + i[0]}>{insightLabel(i[0])}</span> {i[1]}
              </p>
            ))}
            <p className="mut">Insight berbasis aturan (rule-based), bukan model AI terlatih.</p>
          </div>
        </>
      ) : (
        <Empty text="Skor dan grafik muncul setelah ada minimal 3 bulan data transaksi. Status: Data Belum Cukup." />
      )}
    </>
  )
}
