export const reducedMotion = () => matchMedia('(prefers-reduced-motion: reduce)').matches

/** Memberi animasi masuk bertahap (stagger) ke elemen-elemen halaman. */
export function reveal() {
  if (reducedMotion()) return
  const root =
    document.querySelector('#app main') || document.querySelector('#app .wrap') || document.querySelector('#app .hero .in')
  if (!root) return
  const list: Element[] = []
  Array.from(root.children).forEach((c) => (c.classList.contains('grid') ? list.push(...Array.from(c.children)) : list.push(c)))
  list.forEach((el, i) => {
    ;(el as HTMLElement).style.setProperty('--i', String(Math.min(i, 12)))
    el.classList.add('rv')
  })
}
