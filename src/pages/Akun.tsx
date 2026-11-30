import { go, resetState, update, useStore } from '@/lib/store'
import { toast } from '@/lib/ui'

export default function Akun() {
  const S = useStore()
  const p = S.prof
  const user = S.user!

  const logout = () => {
    update((s) => {
      s.user = null
    })
    go('splash')
    toast('Anda telah keluar.')
  }

  const reset = () => {
    if (confirm('Hapus semua data TRUSTCAP di perangkat ini?')) {
      resetState()
      go('splash')
    }
  }

  return (
    <>
      <h2>Profil dan Pengaturan</h2>
      <div className="grid">
        <div className="card">
          <h3>Informasi pengguna</h3>
          <p>
            {user.name}
            <br />
            {user.email}
            <br />
            {user.phone || '-'}
          </p>
        </div>
        <div className="card">
          <h3>Informasi usaha</h3>
          {p ? (
            <p>
              {p.biz} · {p.type}
              <br />
              {p.loc} · {p.years} tahun
              <br />
              Legalitas: {p.legal}
            </p>
          ) : (
            <p className="mut">Belum diisi.</p>
          )}
          <a className="btn s" href="#onboard" style={{ textDecoration: 'none' }}>
            Ubah profil usaha
          </a>
        </div>
      </div>
      <div className="card">
        <h3>Persetujuan data dan privasi</h3>
        <label style={{ display: 'flex', gap: 8, alignItems: 'center', fontWeight: 400 }}>
          <input
            type="checkbox"
            style={{ width: 'auto' }}
            checked={S.consent}
            onChange={(e) => {
              const v = e.target.checked
              update((s) => {
                s.consent = v
              })
              toast(v ? 'Persetujuan disimpan' : 'Persetujuan dicabut')
            }}
          />{' '}
          Saya menyetujui data usaha saya diolah untuk analisis simulasi ini.
        </label>
        <p className="mut">
          Kebijakan privasi: seluruh data hanya disimpan di browser perangkat ini (localStorage). Tidak ada data dikirim ke server, tidak
          ada akses rekening nyata, dan Anda dapat menghapus semua data kapan saja. Model penilaian adalah simulasi dan memiliki
          keterbatasan.
        </p>
      </div>
      <div className="row">
        <button className="btn o" onClick={logout}>
          Keluar
        </button>
        <button className="btn o" onClick={reset} style={{ color: 'var(--r)' }}>
          Hapus semua data
        </button>
      </div>
    </>
  )
}
