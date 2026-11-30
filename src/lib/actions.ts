import { DEMO, demoTx } from './data'
import { hs, now } from './format'
import { go, update } from './store'
import { toast } from './ui'

export function loadDemo() {
  update((s) => {
    if (!s.users.find((u) => u.email == 'demo@trustcap.id'))
      s.users.push({ name: 'Rina Wulandari', email: 'demo@trustcap.id', phone: '081234567890', ph: hs('demo1234') })
    s.user = { name: 'Rina Wulandari', email: 'demo@trustcap.id', phone: '081234567890' }
    s.prof = { ...DEMO.prof }
    s.tx = demoTx()
    s.src = { bank: true, pos: true }
    s.hist.prof.push({ t: now(), x: 'Data demo dimuat (bukan data bisnis nyata)' })
  })
  toast('Data demo dimuat. Ini bukan data bisnis nyata.')
  go('home')
}

export const formData = (f: HTMLFormElement) => Object.fromEntries(new FormData(f)) as Record<string, string>
