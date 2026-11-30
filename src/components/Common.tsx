import type { ReactNode } from 'react'
import type { BadgeKind } from '@/lib/types'

export const NAV: [string, string][] = [
  ['home', 'Beranda'],
  ['analisis', 'Analisis Keuangan'],
  ['skor', 'Skor Kredit'],
  ['simulasi', 'Simulasi Pinjaman'],
  ['rekomendasi', 'Rekomendasi'],
  ['connect', 'Data Usaha'],
  ['riwayat', 'Riwayat'],
  ['akun', 'Profil'],
]

export function Shell({ route, children }: { route: string; children: ReactNode }) {
  return (
    <div className="shell">
      <nav aria-label="Menu utama">
        <div className="logo">TRUSTCAP</div>
        {NAV.map(([k, l]) => (
          <a key={k} href={'#' + k} className={k == route ? 'on' : ''}>
            {l}
          </a>
        ))}
      </nav>
      <main key={route}>{children}</main>
    </div>
  )
}

export function Empty({ text, href = '#connect' }: { text: string; href?: string }) {
  return (
    <div className="card" style={{ textAlign: 'center' }}>
      <h3>Data belum tersedia</h3>
      <p className="mut">{text}</p>
      <a className="btn" href={href} style={{ textDecoration: 'none', display: 'inline-block', marginTop: 8 }}>
        Hubungkan atau tambah data
      </a>
    </div>
  )
}

export const Disclaimer = () => (
  <div className="note">
    Model simulasi prototype: bobot dan kategori belum divalidasi dengan data riil. Bukan skor kredit resmi dan bukan jaminan
    persetujuan. Keputusan pembiayaan sepenuhnya kewenangan lembaga keuangan mitra.
  </div>
)

export const insightLabel = (k: BadgeKind) => (k == 'ok' ? 'Baik' : k == 'wn' ? 'Perhatian' : 'Risiko')

export const Spinner = ({ text }: { text: string }) => (
  <>
    <span className="sp"></span> {text}
  </>
)
