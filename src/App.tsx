import { Fragment, useLayoutEffect, type ComponentType } from 'react'
import { useHash, useStore } from '@/lib/store'
import { reveal } from '@/lib/motion'
import { Shell } from '@/components/Common'
import { Modal, Toast } from '@/components/Overlays'
import { AnimatedThemeToggler } from '@/components/ui/animated-theme-toggler'
import Splash from '@/pages/Splash'
import Auth from '@/pages/Auth'
import Onboard from '@/pages/Onboard'
import Connect from '@/pages/Connect'
import Home from '@/pages/Home'
import Analisis from '@/pages/Analisis'
import Skor from '@/pages/Skor'
import Simulasi from '@/pages/Simulasi'
import Rekomendasi from '@/pages/Rekomendasi'
import Riwayat from '@/pages/Riwayat'
import Akun from '@/pages/Akun'

const PAGES: Record<string, ComponentType> = {
  splash: Splash,
  auth: Auth,
  onboard: Onboard,
  connect: Connect,
  home: Home,
  analisis: Analisis,
  skor: Skor,
  simulasi: Simulasi,
  rekomendasi: Rekomendasi,
  riwayat: Riwayat,
  akun: Akun,
}
const BARE = ['splash', 'auth', 'onboard']

export default function App() {
  const S = useStore()
  const hash = useHash()

  // Aturan routing sama dengan versi asli
  let r = hash || 'splash'
  if (!S.user && !['splash', 'auth'].includes(r)) r = 'auth'
  if (S.user && ['splash', 'auth'].includes(r)) r = S.prof ? 'home' : 'onboard'
  if (!PAGES[r]) r = 'home'
  const Page = PAGES[r]

  useLayoutEffect(() => {
    scrollTo(0, 0)
    reveal()
  }, [r])

  return (
    <>
      {BARE.includes(r) ? (
        <Fragment key={r}>
          <Page />
        </Fragment>
      ) : (
        <Shell route={r}>
          <Page />
        </Shell>
      )}
      <Toast />
      <Modal />
      <AnimatedThemeToggler />
    </>
  )
}
