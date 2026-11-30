import { useState } from 'react'
import { calc, maxP, pmt } from '@/lib/analytics'
import { now, R } from '@/lib/format'
import { update, useStore } from '@/lib/store'
import { toast } from '@/lib/ui'
import { Num } from '@/components/Num'

export default function Simulasi() {
  const S = useStore()
  const c = calc(S)
  const net0 = c ? Math.round(c.net) : S.prof ? S.prof.rev - S.prof.exp : 5e6

  const [a, setA] = useState(20000000)
  const [n, setN] = useState(12)
  const [rt, setRt] = useState(18)
  const [netStr, setNet] = useState(String(Math.max(0, net0)))

  const net = +netStr || 0,
    r = rt / 1200,
    m = pmt(a, r, n),
    tot = m * n,
    ra = net > 0 ? m / net : Infinity,
    st = ra <= 0.3 ? ['Mampu', 'ok'] : ra <= 0.4 ? ['Perlu Hati-hati', 'wn'] : ['Berisiko', 'rk']

  const saveSim = () => {
    update((s) => {
      s.hist.sim.push({ t: now(), x: `${R(a)}, ${n} bln, ${rt}% → cicilan ${R(m)} (${st[0]})` })
    })
    toast('Simulasi disimpan.')
  }

  return (
    <>
      <h2>Financing Simulator</h2>
      <div className="card">
        <div className="f2">
          <div>
            <label htmlFor="amt">
              Nominal pembiayaan: <b>{R(a)}</b>
            </label>
            <input type="range" id="amt" min="1000000" max="200000000" step="1000000" value={a} onChange={(e) => setA(+e.target.value)} />
          </div>
          <div>
            <label htmlFor="ten">
              Tenor: <b>{n} bulan</b>
            </label>
            <input type="range" id="ten" min="3" max="60" step="1" value={n} onChange={(e) => setN(+e.target.value)} />
          </div>
          <div>
            <label htmlFor="rt">
              Bunga efektif per tahun: <b>{rt}%</b>
            </label>
            <input type="range" id="rt" min="6" max="36" step="0.5" value={rt} onChange={(e) => setRt(+e.target.value)} />
          </div>
          <div>
            <label htmlFor="net">Arus kas bersih bulanan (Rp)</label>
            <input type="number" id="net" min="0" value={netStr} onChange={(e) => setNet(e.target.value)} />
          </div>
        </div>
      </div>
      <div className="card" id="simout">
        <div className="grid">
          <div className="stat">
            <span className="mut">Cicilan per bulan</span>
            <b>
              <Num value={m} f="r" />
            </b>
          </div>
          <div className="stat">
            <span className="mut">Total bunga</span>
            <b>
              <Num value={tot - a} f="r" />
            </b>
          </div>
          <div className="stat">
            <span className="mut">Total pembayaran</span>
            <b>
              <Num value={tot} f="r" />
            </b>
          </div>
          <div className="stat">
            <span className="mut">Cicilan / arus kas bersih</span>
            <b>{isFinite(ra) ? <Num value={ra * 100} f="p" /> : '–'}</b>
          </div>
        </div>
        <p style={{ marginTop: 10 }}>
          Status kemampuan: <span className={'bd ' + st[1]}>{st[0]}</span>
        </p>
        <p>
          Rekomendasi nominal aman (cicilan ≤30% arus kas bersih):{' '}
          <b>
            <Num value={maxP(net * 0.3, r, n)} f="r" />
          </b>
        </p>
      </div>
      <div className="row">
        <button className="btn" onClick={saveSim}>
          Simpan simulasi
        </button>
      </div>
      <p className="mut" style={{ marginTop: 10 }}>
        Metode: bunga efektif dengan cicilan anuitas tetap. Estimasi saja; ketentuan sebenarnya ditetapkan lembaga pembiayaan.
      </p>
    </>
  )
}
