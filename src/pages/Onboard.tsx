import type { FormEvent } from 'react'
import { formData, loadDemo } from '@/lib/actions'
import { now } from '@/lib/format'
import { getState, go, update, useStore } from '@/lib/store'
import { toast } from '@/lib/ui'
import type { Profile } from '@/lib/types'

const TYPES = ['Kuliner', 'Fashion', 'Retail', 'Jasa', 'Perdagangan', 'Lainnya']
const LEGAL = ['Belum terdaftar', 'NIB', 'NIB + NPWP', 'Badan usaha']

export default function Onboard() {
  const S = useStore()
  const p: Partial<Profile> = S.prof || {}

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = formData(e.currentTarget)
    const o = getState().prof
    const np: Profile = {
      biz: d.biz,
      owner: d.owner,
      type: d.type,
      loc: d.loc,
      years: +d.years,
      rev: +d.rev,
      exp: +d.exp,
      trx: +d.trx,
      emp: +d.emp,
      legal: d.legal,
    }
    if (np.exp > np.rev * 3) return toast('Pengeluaran tampak tidak wajar dibanding omzet. Periksa angka.')
    const ch = o ? (Object.keys(np) as (keyof Profile)[]).filter((k) => o[k] != np[k]) : []
    update((s) => {
      s.hist.prof.push({ t: now(), x: o ? (ch.length ? 'Mengubah: ' + ch.join(', ') : 'Tidak ada perubahan') : 'Profil usaha dibuat' })
      s.prof = np
    })
    toast('Profil usaha tersimpan.')
    go(getState().tx.length ? 'home' : 'connect')
  }

  return (
    <div className="wrap" style={{ maxWidth: 720 }}>
      <h2>Profil Usaha</h2>
      <p className="mut">Data ini dipakai untuk seluruh analisis.</p>
      <form className="card" onSubmit={onSubmit}>
        <div className="f2">
          <div>
            <label>Nama usaha</label>
            <input name="biz" defaultValue={p.biz ?? ''} required />
          </div>
          <div>
            <label>Nama pemilik</label>
            <input name="owner" defaultValue={p.owner || S.user?.name || ''} required />
          </div>
          <div>
            <label>Jenis usaha</label>
            <select name="type" defaultValue={p.type ?? TYPES[0]}>
              {TYPES.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
          <div>
            <label>Lokasi usaha</label>
            <input name="loc" defaultValue={p.loc ?? ''} required />
          </div>
          <div>
            <label>Lama usaha (tahun)</label>
            <input name="years" type="number" min="0" step="0.5" defaultValue={p.years ?? ''} required />
          </div>
          <div>
            <label>Rata-rata omzet bulanan (Rp)</label>
            <input name="rev" type="number" min="1" defaultValue={p.rev ?? ''} required />
          </div>
          <div>
            <label>Rata-rata pengeluaran bulanan (Rp)</label>
            <input name="exp" type="number" min="0" defaultValue={p.exp ?? ''} required />
          </div>
          <div>
            <label>Jumlah transaksi bulanan</label>
            <input name="trx" type="number" min="1" defaultValue={p.trx ?? ''} required />
          </div>
          <div>
            <label>Jumlah karyawan</label>
            <input name="emp" type="number" min="0" defaultValue={p.emp ?? ''} required />
          </div>
          <div>
            <label>Status legalitas</label>
            <select name="legal" defaultValue={p.legal ?? LEGAL[0]}>
              {LEGAL.map((x) => (
                <option key={x}>{x}</option>
              ))}
            </select>
          </div>
        </div>
        <div className="row" style={{ marginTop: 14 }}>
          <button className="btn">Simpan profil</button>
          {S.prof ? (
            <a className="btn s" href="#home" style={{ textDecoration: 'none' }}>
              Kembali
            </a>
          ) : (
            <button type="button" className="btn g" onClick={loadDemo}>
              Gunakan Data Demo
            </button>
          )}
        </div>
      </form>
    </div>
  )
}
