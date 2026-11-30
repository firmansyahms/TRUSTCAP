import type { ReactNode } from 'react'

// ---- toast ----
type ToastFn = (t: string, ms: number) => void
let toastFn: ToastFn | null = null
export const registerToast = (f: ToastFn | null) => {
  toastFn = f
}
export const toast = (t: string, ms = 2600) => {
  toastFn?.(t, ms)
}

// ---- modal ----
interface ModalApi {
  open: (n: ReactNode) => void
  close: () => void
}
let modalApi: ModalApi | null = null
export const registerModal = (m: ModalApi | null) => {
  modalApi = m
}
export const openModal = (n: ReactNode) => modalApi?.open(n)
export const closeModal = () => modalApi?.close()
