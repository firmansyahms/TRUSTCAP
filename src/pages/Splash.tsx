import { loadDemo } from '@/lib/actions'

export default function Splash() {
  return (
    <div className="hero">
      <div className="in">
        <div className="logoBig">TRUSTCAP</div>
        <p>
          <b>Your Business, Our Trust.</b>
        </p>
        <svg className="house" viewBox="0 0 200 110" width="220" aria-hidden="true">
          <g className="bob">
            <rect className="h-base" x="20" y="50" width="160" height="50" rx="8" fill="var(--pl)" />
            <path className="h-roof" d="M10 52 L100 12 L190 52Z" fill="var(--p)" />
            <rect className="h-door" x="85" y="68" width="30" height="32" rx="4" fill="var(--g)" />
            <rect className="h-win" x="35" y="64" width="35" height="20" rx="4" fill="var(--card)" />
            <rect className="h-win" x="130" y="64" width="35" height="20" rx="4" fill="var(--card)" />
          </g>
        </svg>
        <p className="mut">
          Platform penilaian kredit alternatif untuk UMKM Indonesia. Analisis transaksi, arus kas, dan stabilitas usaha untuk membuka
          akses pembiayaan, tanpa laporan keuangan formal atau agunan besar.
        </p>
        <div className="row" style={{ justifyContent: 'center', marginTop: 14 }}>
          <a className="btn" href="#auth" style={{ textDecoration: 'none' }}>
            Mulai Sekarang
          </a>
          <button className="btn g" onClick={loadDemo}>
            Gunakan Data Demo
          </button>
        </div>
        <p className="mut" style={{ marginTop: 18 }}>
          Prototype dengan data simulasi.
        </p>
      </div>
    </div>
  )
}
