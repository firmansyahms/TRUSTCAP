import { useState, type FormEvent } from 'react'
import { formData } from '@/lib/actions'
import { ml, monthsBack, R } from '@/lib/format'
import { update, useStore } from '@/lib/store'
import { toast } from '@/lib/ui'
import type { Tx } from '@/lib/types'
import { Spinner } from '@/components/Common'

const SRC: [string, string, string][] = [
  ['bank', 'Rekening Bank', 'Koneksi simulasi, tanpa kredensial'],
  ['ewallet', 'E-wallet', 'Koneksi simulasi, tanpa PIN/OTP'],
  ['pos', 'Sistem POS', 'Koneksi simulasi'],
  ['manual', 'Input Transaksi Manual', 'Tambahkan data bulanan sendiri'],
]
const SRC_LABEL: Record<Tx['src'], string> = { demo: 'Demo', sim: 'Simulasi', manual: 'Manual' }

export default function Connect() {
  const S = useStore()
  const [busy, setBusy] = useState<string | null>(null)

  const conn = (k: string) => {
    setBusy(k)
    setTimeout(() => {
      update((s) => {
        s.src[k] = true
        if (s.prof && s.tx.length < 3) {
          const L = monthsBack(6),
            r = s.prof,
            g = [0.93, 0.96, 0.98, 1, 1.03, 1.06]
          s.tx = L.map((m, i) => ({ m, in: r.rev * g[i], out: r.exp * (0.95 + i * 0.01), n: Math.round(r.trx * g[i]), src: 'sim' }))
        }
      })
      toast('Terhubung (simulasi). Data contoh dibuat dari profil Anda.')
      setBusy(null)
    }, 900)
  }

  const disc = (k: string) => {
    update((s) => {
      delete s.src[k]
      if (!Object.keys(s.src).length) s.tx = s.tx.filter((x) => x.src == 'manual')
    })
    toast('Koneksi dibatalkan.')
  }

  const addTx = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const form = e.currentTarget
    const d = formData(form)
    const x: Tx = { m: d.m, in: +d.in, out: +d.out, n: +d.n, src: 'manual' }
    update((s) => {
      s.tx = s.tx
        .filter((t) => t.m != x.m)
        .concat(x)
        .sort((a, b) => (a.m < b.m ? -1 : 1))
      s.src.manual = true
    })
    form.reset()
    toast('Data transaksi ditambahkan.')
  }

  const clearTx = () => {
    update((s) => {
      s.tx = []
      s.src = {}
    })
    toast('Data transaksi dihapus.')
  }

  return (
    <>
      <h2>Hubungkan Data Usaha</h2>
      <p className="mut">Semua koneksi bersifat simulasi. TRUSTCAP tidak pernah meminta PIN, password bank, atau OTP.</p>
      {!S.prof && (
        <div className="note">
          Isi <a href="#onboard">profil usaha</a> terlebih dahulu agar data simulasi sesuai profil Anda.
        </div>
      )}
      <div className="grid" style={{ marginTop: 12 }}>
        {SRC.map(([k, name, desc]) => {
          const on = S.src[k]
          return (
            <div className="card" key={k}>
              <h3>{name}</h3>
              <p className="mut">{desc}</p>
              <span className={'bd ' + (on ? 'ok' : 'pp')}>{on ? 'Terhubung' : 'Belum terhubung'}</span>
              <div className="row" style={{ marginTop: 10 }}>
                {k == 'manual' ? null : on ? (
                  <button className="btn o" onClick={() => disc(k)}>
                    Batalkan
                  </button>
                ) : (
                  <button className="btn" disabled={busy == k} onClick={() => conn(k)}>
                    {busy == k ? <Spinner text="Menghubungkan…" /> : 'Hubungkan'}
                  </button>
                )}
              </div>
            </div>
          )
        })}
      </div>
      <form className="card" onSubmit={addTx}>
        <h3>Tambah Data Transaksi</h3>
        <div className="f2">
          <div>
            <label>Bulan</label>
            <input name="m" type="month" required />
          </div>
          <div>
            <label>Pemasukan (Rp)</label>
            <input name="in" type="number" min="0" required />
          </div>
          <div>
            <label>Pengeluaran (Rp)</label>
            <input name="out" type="number" min="0" required />
          </div>
          <div>
            <label>Jumlah transaksi</label>
            <input name="n" type="number" min="0" required />
          </div>
        </div>
        <button className="btn" style={{ marginTop: 12 }}>
          Tambah data
        </button>
      </form>
      <div className="card">
        <div className="row" style={{ justifyContent: 'space-between' }}>
          <h3>Riwayat Data Transaksi</h3>
          {S.tx.length ? (
            <button className="btn o" onClick={clearTx}>
              Hapus semua
            </button>
          ) : null}
        </div>
        {S.tx.length ? (
          <div className="scroll">
            <table>
              <thead>
                <tr>
                  <th>Bulan</th>
                  <th>Pemasukan</th>
                  <th>Pengeluaran</th>
                  <th>Transaksi</th>
                  <th>Sumber</th>
                </tr>
              </thead>
              <tbody>
                {S.tx.map((x) => (
                  <tr key={x.m}>
                    <td>{ml(x.m)}</td>
                    <td>{R(x.in)}</td>
                    <td>{R(x.out)}</td>
                    <td>{x.n}</td>
                    <td>{SRC_LABEL[x.src]}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        ) : (
          <p className="mut">Belum ada data. Hubungkan sumber atau tambah manual (minimal 3 bulan untuk skor).</p>
        )}
      </div>
    </>
  )
}
