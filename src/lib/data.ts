import type { Partner, Profile, Tx } from './types'
import { monthsBack } from './format'

export const DEMO: { prof: Profile; i: number[]; o: number[]; n: number[] } = {
  prof: { biz: 'Tahuku', owner: 'Rina Wulandari', type: 'Kuliner', loc: 'Malang, Jawa Timur', years: 3, rev: 25e6, exp: 17e6, trx: 350, emp: 4, legal: 'NIB' },
  i: [22.8, 24, 24.6, 25.4, 26, 27.2],
  o: [16.2, 16.5, 17, 17.2, 17.4, 17.7],
  n: [315, 330, 345, 355, 370, 385],
}

export const demoTx = (): Tx[] =>
  monthsBack(6).map((m, k) => ({ m, in: DEMO.i[k] * 1e6, out: DEMO.o[k] * 1e6, n: DEMO.n[k], src: 'demo' }))

export const PART: Partner[] = [
  { n: 'Bank Contoh A (mitra simulasi)', t: 'Bank', j: 'Kredit Usaha Rakyat (simulasi)', a: 10e6, b: 100e6, tn: '12–36 bln', s: 75, l: 2, y: 2, r: 'NIB + NPWP, usaha ≥2 tahun, mutasi rekening 6 bulan' },
  { n: 'Koperasi Maju Bersama (mitra simulasi)', t: 'Koperasi simpan pinjam', j: 'Pinjaman modal kerja anggota', a: 2e6, b: 30e6, tn: '6–24 bln', s: 50, l: 0, y: 1, r: 'Menjadi anggota, usaha ≥1 tahun, identitas pemilik' },
  { n: 'Multi Pembiayaan Contoh (mitra simulasi)', t: 'Lembaga pembiayaan', j: 'Pembiayaan peralatan usaha', a: 15e6, b: 200e6, tn: '12–48 bln', s: 65, l: 1, y: 2, r: 'NIB, usaha ≥2 tahun, faktur/penawaran peralatan' },
  { n: 'Fintech Lending Contoh (mitra simulasi)', t: 'Fintech lending berizin', j: 'Pinjaman produktif jangka pendek', a: 1e6, b: 50e6, tn: '3–12 bln', s: 55, l: 0, y: 1, r: 'Data transaksi digital 3 bulan, identitas pemilik' },
]
