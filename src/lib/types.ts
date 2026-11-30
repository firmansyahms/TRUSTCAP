export type BadgeKind = 'ok' | 'pp' | 'wn' | 'rk'

export interface Profile {
  biz: string
  owner: string
  type: string
  loc: string
  years: number
  rev: number
  exp: number
  trx: number
  emp: number
  legal: string
}

export interface Tx {
  m: string
  in: number
  out: number
  n: number
  src: 'demo' | 'sim' | 'manual'
}

export interface User {
  name: string
  email: string
  phone: string
}

export interface StoredUser extends User {
  ph: number
}

export interface HistItem {
  t: string
  x: string
}

export interface ScoreItem {
  t: string
  s: number
  c: string
}

export interface State {
  user: User | null
  users: StoredUser[]
  prof: Profile | null
  src: Record<string, boolean>
  tx: Tx[]
  hist: { score: ScoreItem[]; sim: HistItem[]; prof: HistItem[] }
  consent: boolean
}

export interface Partner {
  n: string
  t: string
  j: string
  a: number
  b: number
  tn: string
  s: number
  l: number
  y: number
  r: string
}
