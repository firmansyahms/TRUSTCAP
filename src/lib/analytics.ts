// Analitik rule-based & transparan (sama persis dengan versi HTML asli)
import type { BadgeKind, State } from './types'
import { avg, cl, cv, J, slope, sum } from './format'

export type Indicator = [name: string, weight: number, value: number, tip: string]
export interface Calc {
  ind: Indicator[]
  score: number
  cat: [string, BadgeKind]
  ai: number
  ao: number
  net: number
  I: number[]
  O: number[]
  N: number[]
  ti: number
  to: number
  ratio: number
}

const LEGAL_PTS: Record<string, number> = { 'Belum terdaftar': 0, NIB: 25, 'NIB + NPWP': 35, 'Badan usaha': 40 }
export const LEGAL_LV: Record<string, number> = { 'Belum terdaftar': 0, NIB: 1, 'NIB + NPWP': 2, 'Badan usaha': 3 }

export function calc(S: State): Calc | null {
  if (!S.prof || S.tx.length < 3) return null
  const t = S.tx,
    I = t.map((x) => x.in),
    O = t.map((x) => x.out),
    N = t.map((x) => x.n),
    ai = avg(I),
    ao = avg(O),
    net = ai - ao,
    p = S.prof
  const lg = LEGAL_PTS[p.legal] || 0
  const ind: Indicator[] = [
    ['Konsistensi transaksi', 25, cl((100 - cv(N) * 300) * 0.7 + Math.min(avg(N) / 300, 1) * 30), 'Jaga jumlah transaksi tetap stabil tiap bulan dan tingkatkan volumenya.'],
    ['Stabilitas pendapatan', 25, cl(100 - cv(I) * 250 + Math.max(0, slope(I) / ai) * 300), 'Kurangi fluktuasi omzet, misalnya lewat pelanggan tetap atau langganan.'],
    ['Kesehatan arus kas', 20, cl(((ai - ao) / ai / 0.4) * 100), 'Tekan pengeluaran agar margin bersih mendekati 40% dari omzet.'],
    ['Kemampuan pembayaran', 20, cl((t.filter((x) => x.in > x.out).length / t.length) * 50 + Math.min(net / (0.25 * ai), 1) * 50), 'Pastikan arus kas bersih positif setiap bulan dan sisihkan dana cadangan.'],
    ['Stabilitas operasional', 10, cl(Math.min(+p.years / 5, 1) * 40 + lg + Math.min(+p.emp / 5, 1) * 20), 'Lengkapi legalitas (NIB/NPWP) dan jaga kesinambungan operasional.'],
  ]
  const score = Math.round(sum(ind.map((i) => (i[1] * i[2]) / 100)))
  const cat: [string, BadgeKind] =
    score >= 80 ? ['Sangat Baik', 'ok'] : score >= 65 ? ['Baik', 'pp'] : score >= 50 ? ['Perlu Perhatian', 'wn'] : ['Risiko Tinggi', 'rk']
  return { ind, score, cat, ai, ao, net, I, O, N, ti: sum(I), to: sum(O), ratio: ao / ai }
}

export type Warn = [BadgeKind, string, string]
export function pred(S: State) {
  const c = calc(S)
  if (!c) return null
  const { I, N, ratio } = c,
    si = slope(I),
    sn = slope(N),
    L = S.tx.length,
    w: Warn[] = []
  const f = [1, 2, 3].map((k) => Math.max(0, I[L - 1] + si * k)),
    dn = (N[L - 1] - avg(N)) / avg(N)
  if (si < 0) w.push(['rk', 'Tren pendapatan menurun sekitar ' + J(-si) + ' per bulan.', 'Tinjau produk/penjualan yang melemah dan tambah promosi.'])
  if (dn < -0.1) w.push(['wn', 'Transaksi bulan terakhir ' + Math.round(-dn * 100) + '% di bawah rata-rata.', 'Aktifkan kembali pelanggan lama dan cek kanal penjualan.'])
  if (ratio > 0.85) w.push(['rk', 'Pengeluaran menyerap ' + Math.round(ratio * 100) + '% omzet; ruang aman tipis.', 'Kurangi biaya tidak esensial sebelum mengambil pembiayaan.'])
  if (cv(I) > 0.2) w.push(['wn', 'Omzet berfluktuasi tinggi (variasi ' + Math.round(cv(I) * 100) + '%).', 'Siapkan dana cadangan minimal 2 bulan pengeluaran.'])
  if (!w.length) w.push(['ok', 'Tidak ada peringatan dini pada data saat ini.', 'Pertahankan pola usaha dan pantau setiap bulan.'])
  return { f, w, si, sn, risk: w.some((x) => x[0] == 'rk') ? 'Tinggi' : w.some((x) => x[0] == 'wn') ? 'Sedang' : 'Rendah' }
}

export function insights(S: State): [BadgeKind, string][] {
  const c = calc(S)
  if (!c || !S.prof) return []
  const o: [BadgeKind, string][] = [],
    m = 1 - c.ratio,
    sl = slope(c.I)
  o.push(m >= 0.3 ? ['ok', 'Margin bersih ' + Math.round(m * 100) + '% tergolong sehat.'] : m >= 0.15 ? ['wn', 'Margin bersih ' + Math.round(m * 100) + '%; ada ruang efisiensi.'] : ['rk', 'Margin bersih hanya ' + Math.round(m * 100) + '%; arus kas rawan.'])
  o.push(sl > 0 ? ['ok', 'Omzet tumbuh rata-rata ' + J(sl) + ' per bulan.'] : ['wn', 'Omzet belum menunjukkan pertumbuhan.'])
  o.push(cv(c.N) < 0.12 ? ['ok', 'Frekuensi transaksi konsisten antarbulan.'] : ['wn', 'Frekuensi transaksi cukup bervariasi.'])
  if (S.prof.legal == 'Belum terdaftar') o.push(['wn', 'Daftarkan NIB agar lebih mudah memenuhi syarat mitra pembiayaan.'])
  return o
}

export const pmt = (P: number, r: number, n: number) => (r ? (P * r) / (1 - Math.pow(1 + r, -n)) : P / n)
export const maxP = (m: number, r: number, n: number) => (r ? (m * (1 - Math.pow(1 + r, -n))) / r : m * n)
