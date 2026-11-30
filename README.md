# TRUSTCAP – Alternative Credit Scoring Platform

Prototype platform penilaian kredit alternatif untuk UMKM Indonesia. Semua data adalah **simulasi** dan hanya disimpan di browser (localStorage).

Dibangun dengan **Vite + React + TypeScript + Tailwind CSS**. Desain asli dipertahankan apa adanya (Tailwind preflight dimatikan); yang ditambahkan hanya animasi dan pengganti tema terang/gelap.

## Menjalankan

```bash
npm install
npm run dev       # buka alamat yang muncul, mis. http://localhost:5173
npm run build     # hasil produksi di folder dist/
npm run preview   # mencoba hasil build
```

## Deploy (GitHub Pages)

Proyek ini **harus di-build** dulu; `index.html` di root hanya untuk development. Workflow
[`.github/workflows/deploy.yml`](.github/workflows/deploy.yml) otomatis menjalankan `npm run build`
dan memublikasikan folder `dist/` setiap ada push ke `main`.

Satu kali saja: buka **Settings → Pages → Build and deployment → Source** dan pilih **GitHub Actions**.

## Struktur

```
src/
  App.tsx                     routing hash (#home, #skor, ...)
  index.css                   desain asli + animasi
  components/
    ui/animated-theme-toggler.tsx   komponen asli Magic UI (registry @magicui)
    Chart.tsx                 grafik SVG beranimasi
    Num.tsx                   angka count-up
    Overlays.tsx              toast & modal
    Common.tsx                layout (sidebar), komponen kecil
  lib/
    analytics.ts              perhitungan skor, prediksi, insight (rule-based)
    data.ts                   data demo & mitra simulasi
    store.ts                  state + localStorage (kunci: trustcap_v1)
    format.ts, motion.ts, ui.ts, utils.ts, types.ts
  pages/                      satu file per halaman
```

## Animasi

- Pergantian tema terang/gelap memakai komponen **Magic UI `AnimatedThemeToggler`** (View Transitions API, lingkaran meluas dari tombol). Tema disimpan di localStorage `theme` dan memakai kelas `.dark`.
- Elemen halaman muncul bertahap, angka menghitung naik, grafik tergambar, cincin skor & bar indikator terisi.
- Ilustrasi splash tersusun, modal & toast beranimasi.
- Animasi **tetap berjalan** walau sistem memakai pengaturan *reduce motion* (atur di `RESPECT_REDUCED_MOTION`, `src/lib/motion.ts`).

> Bukan skor kredit resmi dan bukan jaminan persetujuan pembiayaan.

## Responsif

- Desktop: sidebar kiri. Tablet (≤1024px): sidebar lebih ramping.
- Ponsel (≤800px): menu jadi bar atas yang bisa digeser, tab aktif otomatis terlihat, tombol tema di ujung kanan.
- Ponsel kecil (≤560px): kartu & grid lebih rapat, tombol selebar kartu, grafik dengan teks lebih besar,
  tabel bisa digeser, modal menjadi *bottom sheet*, input 16px (iOS tidak auto-zoom).
