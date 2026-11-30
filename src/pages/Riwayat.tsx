import type { ReactNode } from 'react'
import { calc } from '@/lib/analytics'
import { now, R } from '@/lib/format'
import { getState, useStore } from '@/lib/store'
import { openModal, toast } from '@/lib/ui'

function List<T>({ items, render }: { items: T[]; render: (x: T) => ReactNode }) {
  return items.length ? (
    <>
      {items
        .slice()
        .reverse()
        .map((x, i) => (
          <p key={i}>{render(x)}</p>
        ))}
    </>
  ) : (
    <p className="mut">Belum ada riwayat.</p>
  )
}

const copy = (t: string) => {
  try {
    navigator.clipboard.writeText(t).then(
      () => toast('Laporan disalin.'),
      () => toast('Gagal menyalin. Blok teks secara manual.'),
    )
  } catch {
    toast('Gagal menyalin. Blok teks secara manual.')
  }
}

function openReport() {
  const S = getState()
  const c = calc(S)
  if (!c || !S.prof) return toast('Data Belum Cukup untuk laporan.')
  const t = `LAPORAN TRUSTCAP (SIMULASI)\nUsaha: ${S.prof.biz} (${S.prof.type}), ${S.prof.loc}\nDibuat: ${now()}\n\nPeriode: ${S.tx.length} bulan\nTotal pemasukan: ${R(c.ti)}\nTotal pengeluaran: ${R(c.to)}\nArus kas bersih: ${R(c.ti - c.to)}\nRasio pengeluaran: ${Math.round(c.ratio * 100)}%\n\nSkor alternatif: ${c.score}/100 (${c.cat[0]})\n${c.ind.map((i) => `- ${i[0]} (${i[1]}%): ${Math.round(i[2])}`).join('\n')}\n\nCatatan: model simulasi prototype, bukan skor kredit resmi, bukan jaminan persetujuan.`
  openModal(
    <>
      <h3>Laporan</h3>
      <pre>{t}</pre>
      <button className="btn" style={{ marginTop: 8 }} onClick={() => copy(t)}>
        Salin laporan
      </button>
    </>,
  )
}

export default function Riwayat() {
  const { hist: h } = useStore()
  return (
    <>
      <h2>Riwayat dan Laporan</h2>
      <div className="card">
        <h3>Riwayat analisis kredit</h3>
        <List
          items={h.score}
          render={(x) => (
            <>
              {x.t} · skor <b>{x.s}</b> ({x.c})
            </>
          )}
        />
      </div>
      <div className="card">
        <h3>Riwayat simulasi pembiayaan</h3>
        <List items={h.sim} render={(x) => `${x.t} · ${x.x}`} />
      </div>
      <div className="card">
        <h3>Riwayat perubahan profil</h3>
        <List items={h.prof} render={(x) => `${x.t} · ${x.x}`} />
      </div>
      <div className="card">
        <h3>Laporan keuangan</h3>
        <p className="mut">Ringkasan laporan dari data yang tersimpan.</p>
        <button className="btn" onClick={openReport}>
          Buka laporan
        </button>
      </div>
    </>
  )
}
