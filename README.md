# Website Pribadi — Rafi Bima Tjahyadi

Portofolio developer dengan sidebar navigasi bergaya file-explorer, animasi
fade-in halus (React + Framer Motion), halaman Home (README), Projects
(directory listing), Blog (Markdown), dan Contact. Dibangun dengan
[Astro](https://astro.build).

## 1. Jalankan di komputer kamu

```bash
npm install
npm run dev
```

Buka `http://localhost:4321`.

## 2. Yang sudah diisi vs. yang masih perlu kamu lengkapi

Sudah diisi dengan data kamu: nama, GitHub (Rafi8818), LinkedIn, email, bio,
proyek AI yang sedang berjalan, proyek Hebat Dokter, dan 2 tulisan blog.

Masih perlu kamu lengkapi:
- `src/pages/projects.astro` — field `repo` masih kosong (`''`) untuk kedua
  proyek. Isi dengan link GitHub repo kalau sudah publik, atau hapus baris
  `{p.repo && ...}` di JSX kalau tidak ingin ditampilkan. Field `demo` proyek
  `hebat-dokter` sudah terisi link live demo-nya.
- Kalau proyek AI sudah punya nama resmi, ganti `proyek-ai-tim` di
  `src/pages/projects.astro` dengan nama aslinya.
- Tulis post blog baru dengan menambah file `.md` baru di `src/content/blog/`,
  format frontmatter:
  ```md
  ---
  title: "Judul Post"
  description: "Ringkasan satu kalimat."
  pubDate: 2026-08-27
  tags: ["tag1", "tag2"]
  ---
  Isi tulisan di sini...
  ```

## 3. Deploy gratis

**Vercel (paling mudah):**
1. Push folder ini ke repo GitHub baru.
2. Buka [vercel.com](https://vercel.com) → New Project → import repo tersebut.
3. Vercel otomatis mendeteksi Astro. Klik Deploy.

**GitHub Pages:**
1. Push ke GitHub, lalu di `astro.config.mjs` set `site: 'https://username.github.io'`
   dan `base: '/nama-repo'` (jika bukan repo `username.github.io`).
2. Tambahkan GitHub Action `withastro/action` (lihat docs.astro.build/en/guides/deploy/github/),
   atau jalankan `npm run build` lalu push isi folder `dist/` ke branch `gh-pages`.

## 4. Struktur folder

```
src/
  layouts/Layout.astro       ← sidebar + tab bar (dipakai semua halaman)
  components/Reveal.tsx      ← komponen React (Framer Motion) untuk animasi fade-in
  pages/
    index.astro              ← Home
    projects.astro           ← Projects
    blog/index.astro         ← daftar blog
    blog/[...slug].astro     ← render tiap post
    contact.astro            ← Contact
  content/blog/*.md          ← tulisan blog
  styles/global.css          ← warna, font, token desain (termasuk style kartu .entry)
```

## 5. Catatan teknis

Proyek ini menggunakan `@astrojs/react` untuk menjalankan komponen `Reveal.tsx`
(animasi scroll-in via `framer-motion`). Style untuk elemen yang dirender lewat
komponen React (seperti kartu `.entry`) sengaja diletakkan di `global.css`
(bukan `<style>` di dalam file `.astro`), karena CSS ber-scope Astro tidak bisa
menjangkau elemen yang dirender oleh komponen framework. Kalau menambah
elemen baru di dalam `<Reveal>`, taruh style-nya di `global.css` juga.
