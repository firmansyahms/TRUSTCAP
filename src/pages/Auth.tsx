import { useState, type FormEvent } from 'react'
import { formData, loadDemo } from '@/lib/actions'
import { hs } from '@/lib/format'
import { getState, go, update } from '@/lib/store'
import { toast } from '@/lib/ui'

export default function Auth() {
  const [tab, setTab] = useState<'login' | 'reg'>('login')

  const onLogin = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = formData(e.currentTarget)
    const u = getState().users.find((u) => u.email == d.email && u.ph == hs(d.pw))
    if (!u) return toast('Email atau password salah.')
    update((s) => {
      s.user = { name: u.name, email: u.email, phone: u.phone }
    })
    go(getState().prof ? 'home' : 'onboard')
  }

  const onReg = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault()
    const d = formData(e.currentTarget)
    if (d.pw.length < 8) return toast('Password minimal 8 karakter.')
    if (!/^(\+62|0)8\d{7,12}$/.test(d.phone.replace(/[\s-]/g, ''))) return toast('Nomor telepon tidak valid. Contoh: 081234567890')
    if (getState().users.some((u) => u.email == d.email)) return toast('Email sudah terdaftar. Silakan masuk.')
    const u = { name: d.name.trim(), email: d.email, phone: d.phone, ph: hs(d.pw) }
    update((s) => {
      s.users.push(u)
      s.user = { name: u.name, email: u.email, phone: u.phone }
    })
    toast('Pendaftaran berhasil. Selamat datang!')
    go('onboard')
  }

  return (
    <div className="wrap">
      <div className="logoBig" style={{ fontSize: '1.8rem' }}>
        TRUSTCAP
      </div>
      <div className="card">
        <div className="tabs">
          <button className={'btn ' + (tab == 'login' ? '' : 's')} onClick={() => setTab('login')}>
            Masuk
          </button>
          <button className={'btn ' + (tab == 'reg' ? '' : 's')} onClick={() => setTab('reg')}>
            Daftar
          </button>
        </div>
        {tab == 'login' ? (
          <form key="login" onSubmit={onLogin}>
            <label>Email</label>
            <input name="email" type="email" required />
            <label>Password</label>
            <input name="pw" type="password" required />
            <div className="row" style={{ marginTop: 14 }}>
              <button className="btn">Masuk</button>
              <button type="button" className="btn g" onClick={loadDemo}>
                Gunakan Data Demo
              </button>
            </div>
          </form>
        ) : (
          <form key="reg" onSubmit={onReg}>
            <label>Nama pemilik usaha</label>
            <input name="name" required />
            <label>Email</label>
            <input name="email" type="email" required />
            <label>Nomor telepon</label>
            <input name="phone" inputMode="tel" placeholder="08xxxxxxxxxx" required />
            <label>Password (min. 8 karakter)</label>
            <input name="pw" type="password" required />
            <button className="btn" style={{ marginTop: 14 }}>
              Daftar
            </button>
          </form>
        )}
        <p className="mut" style={{ marginTop: 12 }}>
          Autentikasi simulasi untuk prototype di perangkat ini, bukan sistem keamanan produksi. Jangan memasukkan kredensial bank asli.
        </p>
      </div>
    </div>
  )
}
