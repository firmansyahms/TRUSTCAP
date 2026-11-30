export const sum = (a: number[]) => a.reduce((x, y) => x + y, 0)
export const avg = (a: number[]) => (a.length ? sum(a) / a.length : 0)
export const sd = (a: number[]) => {
  const m = avg(a)
  return Math.sqrt(avg(a.map((x) => (x - m) ** 2)))
}
export const cl = (x: number, a = 0, b = 100) => Math.max(a, Math.min(b, x))
export const cv = (a: number[]) => (avg(a) ? sd(a) / avg(a) : 1)
export const slope = (a: number[]) => {
  const n = a.length
  if (n < 2) return 0
  const mx = (n - 1) / 2,
    my = avg(a)
  let u = 0,
    d = 0
  a.forEach((y, i) => {
    u += (i - mx) * (y - my)
    d += (i - mx) ** 2
  })
  return u / d
}

export const R = (n: number) => 'Rp' + Math.round(n).toLocaleString('id-ID')
export const J = (n: number) => (n / 1e6).toFixed(1).replace('.', ',') + ' jt'
const MN = ['Jan', 'Feb', 'Mar', 'Apr', 'Mei', 'Jun', 'Jul', 'Agu', 'Sep', 'Okt', 'Nov', 'Des']
export const ml = (m: string) => MN[+m.slice(5) - 1] + ' ' + m.slice(2, 4)
export const hs = (s: string) => {
  let h = 5381
  for (const c of s) h = ((h << 5) + h + c.charCodeAt(0)) | 0
  return h
}
export const now = () => new Date().toLocaleString('id-ID')
export const monthsBack = (n: number) => {
  const d = new Date(),
    o: string[] = []
  for (let i = n - 1; i >= 0; i--) {
    const x = new Date(d.getFullYear(), d.getMonth() - i, 1)
    o.push(x.getFullYear() + '-' + String(x.getMonth() + 1).padStart(2, '0'))
  }
  return o
}
