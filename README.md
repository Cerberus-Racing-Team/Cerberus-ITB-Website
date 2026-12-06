# Cerberus Racing Team ITB — Website

Website resmi Cerberus Racing Team ITB, tim Formula SAE mahasiswa Institut Teknologi Bandung. Desainnya dibuat di Figma lalu dibangun ulang di sini dengan Next.js. Situs ini statis (tanpa backend) dan akan di-deploy ke Vercel dengan domain dari Hostinger.

> **Status (5 Desember 2026):** Fase 0–3 selesai: fondasi, semua halaman, dan galeri (`/gallery`, `/gallery/<event>`, lightbox). Berikutnya Fase 4 (SEO, aksesibilitas) dan Fase 5 (deploy). Rencana lengkap ada di [`docs/PLAN.md`](docs/PLAN.md), log progres di [`docs/PROGRESS.md`](docs/PROGRESS.md).

## Isi

- [Teknologi](#teknologi)
- [Menjalankan di komputer sendiri](#menjalankan-di-komputer-sendiri)
- [Perintah npm](#perintah-npm)
- [Struktur folder](#struktur-folder)
- [Cara kerja](#cara-kerja)
- [Gambar dan aset](#gambar-dan-aset)
- [Alur kerja git](#alur-kerja-git)
- [Deploy](#deploy)
- [Dokumentasi lain](#dokumentasi-lain)

## Teknologi

| Bagian | Pilihan |
|---|---|
| Framework | [Next.js](https://nextjs.org) 16.5 (App Router), React 19.3 |
| Bahasa | TypeScript (strict) |
| Styling | Tailwind CSS 4, token warna dan gaya teks dari Figma di `src/app/globals.css` |
| 3D | three.js lewat React Three Fiber dan drei |
| Animasi | [Motion](https://motion.dev) (`motion/react`, dimuat lewat `LazyMotion`), plus CSS untuk hover |
| Gambar | sharp, untuk script konversi ke WebP |
| Tes | Vitest 5 |
| CI | GitHub Actions (`.github/workflows/ci.yml`) |
| Hosting | Vercel (rencana), domain dari Hostinger |

Next.js 16 punya banyak perubahan dibanding versi sebelumnya. Kalau ragu soal API-nya, baca dokumentasi yang ikut terpasang di `node_modules/next/dist/docs/`.

## Menjalankan di komputer sendiri

**Kebutuhan:** Node.js 24 LTS (versi yang dipakai CI) dan npm. Minimal Node 22.12, karena Vitest 5 tidak mendukung versi di bawahnya.

```bash
git clone https://github.com/Cerberus-Racing-Team/Cerberus-ITB-Website.git
cd Cerberus-ITB-Website
npm ci
npm run dev
```

Buka http://localhost:3000. Perubahan kode langsung terlihat tanpa reload.

**Mencoba di HP:** sambungkan HP ke Wi-Fi atau hotspot yang sama dengan laptop, lalu buka alamat `Network` yang dicetak `npm run dev` (misalnya `http://172.20.10.4:3000`). Next 16 memblokir JavaScript dev untuk alamat selain `localhost`. `next.config.ts` sudah otomatis mengizinkan IP laptop, tapi IP itu dibaca saat server mulai. Jadi setelah pindah jaringan, matikan dan jalankan ulang `npm run dev`.

Untuk mengembangkan situs **tidak perlu** foto asli. Semua gambar yang dipakai situs sudah ada di `public/images/`.

**Form kontak (opsional):** salin `.env.example` menjadi `.env.local` lalu isi `RESEND_API_KEY` (dari resend.com → API Keys). Tanpa key, form tetap tampil, tetapi pengiriman gagal dengan pesan berisi alamat email tim. `.env.local` tidak boleh di-commit (sudah di-gitignore).

## Perintah npm

| Perintah | Fungsi |
|---|---|
| `npm run dev` | Server dev di http://localhost:3000 |
| `npm run build` | Build produksi (semua halaman di-prerender statis) |
| `npm start` | Menjalankan hasil build |
| `npm run lint` | ESLint |
| `npm run typecheck` | Membuat tipe route Next (`next typegen`), lalu `tsc --noEmit` |
| `npm test` | Unit test Vitest (`src/**/*.test.ts`) |
| `npm run images` | Mengonversi foto asli ke WebP dan memperbarui manifest galeri. Lihat [Gambar dan aset](#gambar-dan-aset). |
| `npm run check:assets` | Memastikan semua gambar di `public/images/` berformat WebP dan tidak melebihi batas ukuran |
| `npm run icons` | Membuat ikon situs (`src/app/icon.svg`, `favicon.ico`, `apple-icon.png`) dari logo Cerberus |
| `npm run og-image` | Membuat gambar pratinjau link (`src/app/opengraph-image.jpg`, 1200×630) dari banner Home dan logo |
| `npm run textures` | Membuat salinan kecil tekstur kontur (`public/images/brand/contour-white-{800,1600}.webp`) |

Sebelum membuka pull request, jalankan perintah yang sama dengan CI:

```bash
npm run lint && npm run typecheck && npm test && npm run check:assets && npm run build
```

## Struktur folder

```
.
├── .github/workflows/ci.yml   # CI: lint, typecheck, test, cek gambar, build
├── assets/{brand,sponsors}/   # PNG asli dari Figma (pattern brand, logo sponsor)
├── docs/
│   ├── PLAN.md                # rencana per fase, keputusan, node Figma per halaman
│   └── PROGRESS.md            # log progres
├── public/
│   ├── images/                # WebP hasil `npm run images`
│   │   ├── banners/           #   hero tiap halaman
│   │   ├── gallery/<mobil>/<event>/
│   │   ├── brand/             #   pattern, logo
│   │   └── sponsors/
│   ├── models/                # crt-01.glb, crt-02.glb
│   └── draco/                 # decoder Draco lokal (untuk crt-02.glb)
├── scripts/
│   ├── optimize-images.mjs    # konversi gambar + manifest galeri
│   └── check-assets.mjs       # cek format dan ukuran gambar
├── src/
│   ├── app/                   # route App Router, layout, font, globals.css
│   ├── components/
│   │   ├── layout/            # Navbar, MobileMenu, Footer
│   │   ├── ui/                # ButtonLink, PageHero, TapeDivider, ikon, dll.
│   │   ├── sections/          # bagian khusus per halaman
│   │   ├── gallery/           # filter, grid, paginasi, lightbox, dialog "All events"
│   │   ├── motion/            # animasi: Reveal, Stagger, LineReveal, CountUp, Parallax, WipeReveal
│   │   └── three/             # viewer 3D mobil
│   ├── content/               # data yang ditulis tangan: site.ts, cars.ts
│   ├── data/                  # data hasil generate: gallery.generated.json
│   └── lib/                   # helper (paginate, cn) + tes
├── CLAUDE.md                  # aturan kerja untuk Claude Code
└── next.config.ts
```

## Cara kerja

### Halaman dan layout

- Semua halaman dibuat statis saat build (SSG). Tidak ada database atau API.
- `src/app/layout.tsx` memasang `Navbar`, `Footer`, dan link "Skip to content" di semua halaman. Setiap halaman cukup mengisi kontennya, biasanya diawali `PageHero`.
- Teks yang dipakai di banyak tempat (nama tim, email, alamat, daftar menu, akun sosial) ada di `src/content/site.ts`. Ubah di sana, jangan langsung di komponen.

### Desain dari Figma

- Sumber desain: [Figma "Cerberus Racing ITB — Website"](https://www.figma.com/design/angbvO3ecbmdIM2cZ9qWov/). Halaman desktop (1440 px) ada di "New 2026/2027 Design", versi mobile (390 px) di "New 2026/2027 Design — Mobile". Daftar halaman beserta ID frame-nya ada di `docs/PLAN.md`.
- **Warna:** `navy`, `blue`, `red`, `maroon`, `yellow`, `amber`, `white` didefinisikan di `@theme` pada `globals.css`. Pakai kelas Tailwind seperti `bg-navy` dan `text-yellow`, bukan kode hex.
- **Gaya teks:** text style Figma menjadi utility `type-h1`, `type-lead`, `type-eyebrow`, `type-label`, `type-nav`, `type-small`, `type-accent-h3`. Ukuran mobile dipakai sampai lebar 768 px, lalu ukuran desktop.
- **Font:** PROGO dan Tussilago belum dipakai karena lisensi web-nya belum jelas. Sementara diganti Unbounded dan Lexend Exa dari Google Fonts, sedangkan Montserrat dipakai untuk teks biasa. Untuk mengganti font cukup ubah `src/app/fonts.ts`.
- **Breakpoint:** desain mobile-first. Navbar berganti ke versi desktop mulai `lg` (1024 px), dan `desktop:` sama dengan 1440 px.

### Komponen yang sudah ada

| Komponen | Fungsi |
|---|---|
| `Navbar` | Navbar menempel di atas dengan efek kaca. Link aktif ditandai garis kuning. Di layar kecil berganti tombol menu. |
| `MobileMenu` | Menu layar penuh berbasis `<dialog>`: Esc menutup, fokus terkunci di dalam menu, halaman di belakang tidak ikut ter-scroll. |
| `Footer` | Footer dengan racing stripe, link, kontak, dan ikon sosial. |
| `PageHero` | Hero halaman: foto banner, overlay, tekstur, eyebrow, judul dua baris (putih dan kuning), deskripsi, dan tombol. |
| `ButtonLink` | Tombol berbentuk pil dengan panah. Varian: `primary`, `outline`, `outline-muted`, `outline-dark`. |
| `Eyebrow`, `Breadcrumb` | Label kecil dengan garis merah, dan jejak "Home → Halaman". |
| `TapeDivider` | Dua pita merah dan kuning yang teksnya bergerak pelan. Animasinya berhenti kalau pengguna menyalakan *reduce motion*. |
| `BrandPattern` | Tekstur brand (checker, diagonal, contour) sebagai latar section. |
| `CarViewerLazy` | Model 3D mobil yang bisa diputar. Hanya dimuat di browser, dan menampilkan gambar kalau WebGL tidak tersedia. |

### Viewer 3D

- Model ada di `public/models/crt-01.glb` (dari `CRT01_livery.glb`, kompresi meshopt) dan `crt-02.glb` (dari `CRT02_livery.glb`, kompresi Draco), keduanya bertekstur WebP. Data tiap mobil ada di `src/content/cars.ts`.
- `CarViewerLazy` memuat three.js lewat `next/dynamic` tanpa SSR, jadi tidak membebani halaman lain. Model dimuat dengan `useGLTF(url, "/draco/", true)`: decoder meshopt ikut di bundle, decoder Draco diambil dari `public/draco/` (salinan dari `three/examples/jsm/libs/draco/gltf/`, perlu disalin ulang setelah upgrade three). Tidak ada request ke CDN.
- Viewer ini belum dipasang di halaman mana pun. Rencananya dipakai di halaman Cars.

## Gambar dan aset

Foto dan model asli (±575 MB) **tidak disimpan di repo**. Struktur yang diharapkan script, di folder **induk** repo:

```
<folder induk>/
├── Gallery/<CRT-xx>/<Nama Event>/*.JPG   # foto galeri
├── CRT/                                  # file .glb asli dan gambar livery
└── Cerberus-ITB-Website/                 # repo ini
```

Kalau foto asli disimpan di tempat lain, arahkan script dengan `ASSETS_SRC=/path/ke/folder npm run images`.

**`npm run images` melakukan:**
1. Mengonversi JPEG/PNG ke WebP. Rotasi EXIF ikut diterapkan, jadi foto potret tidak miring, dan metadata dibuang.
2. Mencari kualitas tertinggi (minimal q70) yang masih di bawah batas ukuran. Kalau tetap terlalu besar, dimensinya diperkecil.
3. Menulis `src/data/gallery.generated.json` (daftar event dan foto). File ini jangan diedit manual.
4. Melewati file yang sudah lebih baru dari sumbernya. Pakai `npm run images -- --force` untuk membuat ulang semuanya.

| Jenis | Folder | Batas ukuran |
|---|---|---|
| Galeri | `public/images/gallery/` | ≤ 500 kB |
| Banner (hero) | `public/images/banners/` | ≤ 1 MB |
| Lainnya (brand, sponsor, livery) | `public/images/{brand,sponsors,cars}/` | ≤ 500 kB |

**Menambah event galeri:** taruh foto di `Gallery/<CRT-xx>/<Nama Event>/`, jalankan `npm run images` lalu `npm run check:assets`, tambahkan event itu di `eventInfo` pada `src/content/gallery.ts` (deskripsi; urutan foto dan 4 foto preview kalau berbeda dari urutan file), dan commit file baru di `public/images/gallery/` beserta `gallery.generated.json`. Build gagal kalau ada event di manifest yang belum punya entri. CI hanya mengecek gambar yang sudah di-commit, karena foto aslinya tidak ada di repo.

**Aset dari Figma:** PNG yang diekspor dari Figma disimpan di `assets/<grup>/` (sekarang `brand/` dan `sponsors/`), lalu `npm run images` mengubahnya menjadi WebP lossless. Jangan memakai URL `figma.com/api/mcp/asset/...` langsung di kode, karena URL itu kedaluwarsa dalam 7 hari.

## Alur kerja git

- Satu branch per pekerjaan, lalu pull request ke `main`. Jangan commit langsung ke `main`.
- Pesan commit memakai format [Conventional Commits](https://www.conventionalcommits.org) dengan tipe berikut saja:

| Tipe | Untuk |
|---|---|
| `feat` | Fitur baru |
| `fix` | Perbaikan bug |
| `docs` | Hanya dokumentasi |
| `style` | Format kode (spasi, titik koma) tanpa mengubah logika |
| `refactor` | Merapikan struktur kode tanpa fitur baru atau perbaikan bug |
| `perf` | Peningkatan performa |
| `test` | Menambah atau mengubah tes |
| `chore` | Build tools, dependensi, CI, perawatan rutin |

- CI berjalan di setiap pull request dan setiap push ke `main`: lint, typecheck, test, cek gambar, build. Hasilnya tampil di halaman PR. CI belum bisa dijadikan syarat merge, karena proteksi branch butuh repo publik atau paket GitHub berbayar.

## Deploy

Deploy belum dilakukan. Rencananya (Fase 5 di `docs/PLAN.md`):

1. Import repo ini di [Vercel](https://vercel.com/new). Framework terdeteksi sebagai Next.js, perintah build-nya `npm run build`. Isi environment variable `RESEND_API_KEY` (wajib untuk form kontak), dan opsional `CONTACT_TO`, `CONTACT_FROM` (lihat `.env.example`).
2. Di Vercel, buka Project → Settings → Domains dan tambahkan domain dari Hostinger. Lalu isi record DNS di hPanel Hostinger persis seperti yang diminta Vercel.
3. Form kontak dikirim lewat Server Action + [Resend](https://resend.com), jadi berjalan di Vercel; hosting Premium Hostinger tidak menjalankan kode server. Selama domain belum diverifikasi di Resend, pengirimnya `onboarding@resend.dev` dan Resend hanya mengirim ke email pemilik akun Resend; buat akun Resend dengan `cerberusracingitb@gmail.com`. Setelah domain aktif, verifikasi domain di Resend (record DNS di hPanel) lalu isi `CONTACT_FROM`, mis. `Cerberus Website <noreply@domainmu>`.

## Dokumentasi lain

- [`docs/PLAN.md`](docs/PLAN.md): rencana per fase, keputusan teknis, pemetaan banner, ID frame Figma per halaman, dan pertanyaan yang masih terbuka.
- [`docs/PROGRESS.md`](docs/PROGRESS.md): log progres per sesi, termasuk hasil pengecekan dan catatan masalah.
- [`CLAUDE.md`](CLAUDE.md): aturan kerja untuk Claude Code di repo ini.
- `.mcp.json`: server MCP untuk vault Obsidian. File ini, vault (`docs/vault/`) dan folder `.claude/` hanya ada di komputer pengembang dan di-gitignore, jadi tidak ada di clone baru. Setiap orang yang memakainya perlu `OBSIDIAN_API_KEY` di environment masing-masing.
