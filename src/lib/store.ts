// State global + localStorage (kunci & struktur data sama dengan versi asli)
import { useSyncExternalStore } from 'react'
import type { State } from './types'

const K = 'trustcap_v1'

export const blank = (): State => ({
  user: null,
  users: [],
  prof: null,
  src: {},
  tx: [],
  hist: { score: [], sim: [], prof: [] },
  consent: true,
})

function load(): State {
  try {
    return Object.assign(blank(), JSON.parse(localStorage.getItem(K) || 'null') || {})
  } catch {
    return blank()
  }
}

let S: State = load()
const subs = new Set<() => void>()

const persist = () => {
  try {
    localStorage.setItem(K, JSON.stringify(S))
  } catch {
    /* abaikan */
  }
}

export const getState = () => S

export function update(fn: (s: State) => void) {
  const next: State = structuredClone(S)
  fn(next)
  S = next
  persist()
  subs.forEach((f) => f())
}

export function resetState() {
  S = blank()
  persist()
  subs.forEach((f) => f())
}

const subscribe = (cb: () => void) => {
  subs.add(cb)
  return () => {
    subs.delete(cb)
  }
}

export const useStore = () => useSyncExternalStore(subscribe, getState)

// ---- hash router ----
const subHash = (cb: () => void) => {
  addEventListener('hashchange', cb)
  return () => removeEventListener('hashchange', cb)
}
export const useHash = () => useSyncExternalStore(subHash, () => location.hash.slice(1))
export const go = (r: string) => {
  location.hash = r
}
