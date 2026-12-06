# PROGRESS — Website Cerberus Racing Team ITB

> Log kerja proyek. Entri terbaru di atas. Rencana lengkap ada di `PLAN.md`. Catatan detail ada di Obsidian vault `docs/vault/` (mulai dari `00 Index.md`), yang hanya tersimpan lokal.

## Status sekarang

- **Fase:** 0–3, animasi, form kontak + keamanan sudah di `main`. Fase 4 (SEO, aksesibilitas, performa) di PR #19 (`feat/phase-4`, belum di-merge). Fase 5 (deploy) sedang berjalan: persiapan di repo selesai, langkah di akun Vercel/Hostinger/Resend dikerjakan user mengikuti `docs/DEPLOY.md`.
- **Halaman jadi:** `/`, `/about`, `/cars`, `/team` (Revealed Soon), `/sponsors`, `/contact`, `/gallery`, `/gallery/<event>` (5 event), 404.
- **Git:** jangan push, membuat branch, atau membuat PR tanpa izin user; commit hanya kalau diminta.
- **Hanya lokal (tidak di repo):** `docs/vault/` dan `.claude/` di-gitignore atas keputusan user (2026-12-04).
- **MCP vault:** `obsidian` (HTTP, MCP bawaan plugin) + `cerberus-vault` (`obsidian-mcp-server` 3.9.0) di `.mcp.json` (lokal saja, di-gitignore sejak 2026-12-05). Setup: `docs/vault/Obsidian MCP Setup.md`.
- **Menunggu jawaban user:** font PROGO/Tussilago, jumlah anggota (Home "XX+"), jawaban FAQ "Where can I follow the team?" (lihat "Open questions" di `PLAN.md`).

## Cara lanjut (untuk sesi Claude berikutnya)

1. Buka sesi di folder `ITB/Cerberus/Cerberus-ITB-Website` supaya `CLAUDE.md` terbaca.
2. `npm install` (kalau `node_modules` belum ada), lalu `npm run dev`.
3. Ambil item pertama yang belum dicentang di Fase 1 `PLAN.md`. Untuk halaman, pakai `/build-page <route>` kalau `.claude/commands/` ada di komputer ini.
4. Selesai kerja → `/update-progress`, atau perbarui `PLAN.md` dan file ini secara manual.
5. Buat branch baru per pekerjaan dan buka PR ke `main`. Jangan commit langsung ke `main`.

---

## Log

### 2026-12-06 — Fase 5: persiapan deploy

**Selesai**
- Keputusan user: repo dibuat publik (Vercel Hobby tidak bisa deploy repo privat milik organisasi GitHub), domain `cerberusracingitb.com`, dan semua akun layanan memakai akun tim Cerberus, bukan akun pribadi.
- Riwayat git (92 commit, semua branch) dicek sebelum repo dipublikasikan: tidak ada API key/token/private key. File yang pernah ter-commit lalu dikeluarkan (`.mcp.json`, `.claude/`) hanya berisi placeholder `${OBSIDIAN_API_KEY}` dan daftar izin; `.env.example` selalu kosong. Email author yang terlihat: email user dan bot Dependabot.
- `package.json`: `"engines": { "node": "24.x" }` supaya Vercel memakai Node yang sama dengan CI.
- Domain asli di komentar `siteUrl()` dan `.env.example`.
- `docs/DEPLOY.md`: akun Vercel tim, import proyek, env var, domain + DNS hPanel (nameserver tetap di Hostinger, MX tidak disentuh), Resend + verifikasi domain, daftar cek setelah live, rollback.

**Next**
- Repo sudah publik (2026-12-06). Merge PR #19, lalu ikuti `docs/DEPLOY.md`.

**Pengaturan GitHub (2026-12-06, lewat `gh`, atas izin user)**
- Repo dijadikan publik.
- Dependabot alerts + security updates, secret scanning + push protection: aktif.
- Proteksi branch `main`: wajib lewat PR (0 approval, karena tim kecil), wajib cek CI `Lint, typecheck, test, assets, build` lolos, force push dan hapus branch dilarang. Admin masih bisa melewati aturan (`enforce_admins` mati) untuk keadaan darurat.

### 2026-12-06 — Fase 4: SEO, aksesibilitas, performa

**Selesai**
- **SEO:** `metadataBase` + `siteUrl()` (`NEXT_PUBLIC_SITE_URL` → URL produksi Vercel → localhost), `pageMetadata()` di semua halaman (judul, deskripsi, canonical, Open Graph, X `summary_large_image`), gambar pratinjau link 1200×630 (`npm run og-image`: banner Home + logo + wordmark + garis kuning/merah, 56 KB), `/sitemap.xml` (7 halaman + 5 event), `/robots.txt`. Halaman 404 tidak punya canonical dan diberi `noindex` oleh Next.
- **404 sungguhan:** `src/proxy.ts` membuat `/gallery/<slug-tidak-ada>` menjawab 404 (sebelumnya 200 + noindex).
- **Aksesibilitas (axe-core, WCAG 2.1 A/AA + best practice):** satu-satunya temuan otomatis adalah teks bawah footer (kontras 4,33). Dihitung manual juga warna transparan: `white/45` dan `white/40` gagal, `text-red` di navy 2,78. Diperbaiki: footer `white/60`, petunjuk lightbox `white/60`, placeholder form `white/55`, tahun Milestones memakai token baru `red-light` `#e0503f` (4,2:1). Dialog All events, lightbox, menu mobile, dan form dalam keadaan error lolos. Fokus keyboard dicek dengan tombol Tab sungguhan (cincin kuning 2 px).
- **Performa:** tekstur kontur (di semua hero dan footer) ternyata 230 KB di HP dan ~950 KB di desktop karena garisnya ada di kanal alpha, yang selalu lossless di optimizer Next. Diganti salinan lossy (`npm run textures`, 68 KB / 205 KB, tidak terlihat bedanya) lewat komponen `ContourTexture`. Foto banner hero `fetchPriority="high"`; tekstur hanya prioritas tinggi di Team/404 (di sana tekstur adalah elemen terbesar).
- **Lighthouse mobile, build produksi, throttling nyata (`devtools`):** Home 97, About 97, Cars 95, Team 97, Gallery 97, FSAE Japan 97, Sponsors 97, Contact 97; aksesibilitas, best practices, SEO 100 di semua halaman; LCP 2,3 s, CLS 0.
- **Lighthouse mode simulasi** (dipakai juga oleh PageSpeed Insights): 82–88, Cars 69. Di run tanpa throttling, elemen terbesar sudah tergambar 89 ms (bersamaan dengan konten pertama); angka simulasi lebih rendah karena modelnya menghitung semua request awal di jaringan lambat. Cars ditambah three.js (TBT).
- **Reduced motion** dicek di Chrome headless dengan `--force-prefers-reduced-motion`: tape berhenti (0 px vs 25 px), parallax mati (0 vs 150 px), angka statistik langsung final. Rotasi 3D tidak bisa diukur headless (WebGL), di kode `autoRotate` mati saat reduced motion.
- Peringatan lint `_payload` di tes action diperbaiki.

**Catatan**
- `public/images/brand/contour-white.webp` asli tidak dipakai lagi oleh situs, tetapi tetap dibuat ulang oleh `npm run images`.
- Bug dev saja: di `next dev`, `/gallery` menyisakan `<div hidden id="S:0">` berisi salinan konten (id ganda). Tidak terjadi di build produksi.
- Alat audit (axe-core, Lighthouse) dipasang sementara dengan `--no-save` lalu `npm prune`; tidak masuk `package.json`.

### 2026-12-06 — Keamanan: rate limit, header keamanan, Dependabot

**Selesai**
- **Rate limit form kontak** (`src/lib/rateLimit.ts`, dipakai di `src/app/contact/actions.ts`): 3 pesan per IP per 10 menit, 3 per email pengirim per jam, 30 total per jam per instance server. Hanya pesan valid yang dihitung. Lewat batas → pesan "coba lagi nanti" + alamat email tim.
- **Perbaikan anti-spam:** `startedAt` kosong (`Number("") = 0`) sebelumnya lolos cek waktu; sekarang harus timestamp positif dan minimal 3 detik lalu (tanpa batas atas, supaya tab yang lama terbuka tetap bisa kirim). Ditemukan oleh tes baru.
- **Tes action** (`src/app/contact/actions.test.ts`, Resend dan `next/headers` di-mock, tidak ada email terkirim): kirim valid + Reply-To, bot (honeypot, terlalu cepat, kosong, masa depan), batas per IP, per email, total, kiriman invalid tidak dihitung, tanpa key → gagal. Total 36 tes.
- **Header keamanan** di `next.config.ts`: Content-Security-Policy, `X-Frame-Options: DENY`, `X-Content-Type-Options: nosniff`, `Referrer-Policy`, `Permissions-Policy`, `Cross-Origin-Opener-Policy`. HTTPS/HSTS dari Vercel.
- **CSP dicek di build produksi** (`next start`, konfigurasi preview `next-prod` di `.claude/launch.json` lokal): Home, Cars (model 3D + tekstur), Contact (peta + Server Action), Gallery + lightbox tanpa pelanggaran CSP. Pengecekan pertama menemukan tekstur GLB diblokir (`blob:` di `connect-src`) → diperbaiki. Dev juga dicek.
- **Dependabot** (`.github/dependabot.yml`): PR mingguan (Senin, WIB) untuk npm (minor+patch digabung) dan GitHub Actions, commit `chore`.

**Catatan**
- Rate limit disimpan di memori per instance server: di Vercel tidak 100% ketat. Untuk batas bersama perlu Upstash/Vercel KV atau aturan firewall Vercel.
- CSP memakai `'unsafe-inline'` untuk skrip karena halaman statis tidak bisa membawa nonce per request.
- Dependabot alerts dan security updates di repo masih **mati** (dicek lewat API); menyalakannya perubahan setting repo, menunggu keputusan user.

### 2026-12-06 — Form kontak mengirim email (Resend)

**Selesai**
- `src/app/contact/actions.ts`: Server Action `sendContactMessage` mengirim isi form ke `cerberusracingitb@gmail.com` lewat Resend (paket `resend` 6). Alamat pengunjung dipasang sebagai Reply-To. Tujuan email ditetapkan di server, jadi form tidak bisa dipakai mengirim ke alamat lain.
- `src/lib/contact.ts`: validasi di server (nama, email, panjang pesan) dan isi email (HTML di-escape, subjek satu baris). Tes: `src/lib/contact.test.ts` (total 26 tes).
- `ContactForm`: `useActionState`, tombol "Sending…", error per kolom, pesan berhasil/gagal; isi form tetap ada setelah gagal.
- Anti-spam: kolom jebakan tersembunyi dan batas waktu 3 detik sejak halaman siap (bot mendapat "sent" palsu).
- `.env.example` (di-commit; `.gitignore` diberi `!.env.example`): `RESEND_API_KEY`, `CONTACT_TO`, `CONTACT_FROM`.
- Dicek di browser tanpa key: form kosong → 3 error kolom dan teks tetap; pesan valid → pesan gagal dengan alamat email, server mencatat "RESEND_API_KEY is not set"; kirim < 3 detik setelah halaman dibuka → "sent" palsu tanpa mencoba mengirim; kirim ulang cepat setelah gagal tetap dicoba kirim.

**Catatan**
- Belum ada email yang benar-benar terkirim: menunggu user membuat akun Resend (sebaiknya dengan `cerberusracingitb@gmail.com`, karena sebelum domain diverifikasi Resend hanya mengirim ke email pemilik akun) dan mengisi `RESEND_API_KEY` di `.env.local` / Vercel.
- Tanpa JavaScript, form tetap terkirim lewat progressive enhancement, tetapi ditolak sebagai bot karena timestamp diisi oleh JavaScript.

### 2026-12-05 — Revisi: foto kartu Unity

**Selesai**
- Kartu "Unity" di Values Home memakai foto tim malam hari di JDMFest (`jdmfest/shl00174.webp`, pilihan user), menggantikan `ohu/shl09702.webp`. Dicek di browser.

**Catatan**
- Foto yang sama juga dipakai di Gallery Teaser Home (kotak kecil kiri bawah), jadi muncul dua kali di Home.

### 2026-12-05 — Revisi: model CRT-02 baru, folder `images/cars` dihapus

**Selesai**
- `public/models/crt-02.glb` diganti dengan `../CRT/CRT-02/CRT02_livery.glb` (versi terbaru dengan livery, 3,1 MB; sebelumnya 5,9 MB tanpa livery). 35 mesh, 3 tekstur WebP.
- File baru memakai kompresi **Draco** (sebelumnya meshopt), jadi loader dinyalakan untuk Draco: `useGLTF(url, "/draco/", true)`. Decoder (`draco_decoder.wasm` 192 KB + `draco_wasm_wrapper.js` 58 KB) disalin dari `three/examples/jsm/libs/draco/gltf/` ke `public/draco/`, jadi tidak ada request ke CDN Google. CRT-01 tetap meshopt.
- `public/images/cars/` dihapus (permintaan user). Isinya tekstur livery CRT-01 (tidak dipakai) dan poster CRT-01 untuk browser tanpa WebGL; poster CRT-01 sekarang foto FSAE Japan `dsc-0013.webp`, poster tampil `object-cover`. Entri `cars/*` di `scripts/optimize-images.mjs` dibuang supaya `npm run images` tidak membuatnya lagi.
- Dicek di browser: `/cars` memuat `crt-02.glb`, `/draco/draco_wasm_wrapper.js` dan `/draco/draco_decoder.wasm` (semua 200), model CRT-02 tampil dengan livery, tidak ada request ke `gstatic`, console bersih.

**Catatan**
- Mengonversi model ke meshopt (seperti CRT-01) dengan glTF-Transform tidak bisa: instalasi CLI-nya diblokir izin otomatis. Konversi ini opsional; Draco dengan decoder lokal sudah berjalan.
- CI PR #14 sempat gagal: ESLint memeriksa `public/draco/draco_wasm_wrapper.js` (kode pihak ketiga yang di-minify, 6 error). `public/draco/**` ditambahkan ke ignore di `eslint.config.mjs`. Lint lokal tidak menangkapnya karena output-nya di-pipe ke `tail`, sehingga kode keluar error tertutup; cek berikutnya memakai `set -o pipefail` dan membaca exit code tiap perintah.

### 2026-12-05 — `.mcp.json` hanya lokal

**Selesai**
- `.mcp.json` ditambahkan ke `.gitignore` dan dikeluarkan dari git dengan `git rm --cached` (file di komputer tetap ada). Permintaan user.

**Catatan**
- File ini masih ada di riwayat git (commit lama). Isinya tidak memuat rahasia: API key dibaca dari variabel `${OBSIDIAN_API_KEY}`.
- Di clone baru `.mcp.json` tidak ada; server MCP Obsidian perlu dibuat sendiri (petunjuk di `docs/vault/Obsidian MCP Setup.md`, yang juga lokal).

### 2026-12-05 — Revisi: link Ruang Cipta

**Selesai**
- Logo Ruang Cipta sekarang link ke `https://www.ciptadijaya.com/` (URL dari user). Situs dicek: judul "Ruang Cipta | Home | Digital Laser Cutting Indonesia". Semua 9 logo sponsor kini bisa diklik.

### 2026-12-05 — Revisi: ikon situs

**Selesai**
- Ikon tab browser diganti dari logo Next.js ke logo Cerberus: tanda Cerberus putih (`logo-icon-white.svg`) di kotak navy berujung bulat. Logo berwarna lengkap tidak dipakai karena tulisan "CERBERUS RACING" tidak terbaca di 16 px dan biru tuanya hilang di tab gelap.
- `scripts/generate-icons.mjs` (`npm run icons`) menulis `src/app/icon.svg`, `src/app/favicon.ico` (PNG 16/32/48 di dalam .ico) dan `src/app/apple-icon.png` (180 px, kotak penuh karena iOS memberi sudut sendiri). Next memasang `<link rel="icon">` dan `apple-touch-icon` otomatis; ketiganya dicek ter-serve (200) di dev.

**Catatan**
- Browser menyimpan favicon lama di cache; kalau tab masih menampilkan "N", muat ulang paksa (Cmd+Shift+R) atau buka tab baru.

### 2026-12-05 — Revisi: link sosial, FAQ, sponsor

**Selesai**
- `src/content/site.ts`: LinkedIn `https://www.linkedin.com/company/cerberusracingitb/` dan YouTube `https://www.youtube.com/@cerberusracingteamitb2419` (dari user). Kartu di Contact dan ikon di footer sekarang link.
- FAQ "Can I visit the workshop?" dihapus (permintaan user).
- Logo sponsor bisa diklik dan membuka website sponsor di tab baru (`url` di `src/content/sponsors.ts`, berlaku di `/sponsors` dan Home). Hover naik hanya untuk logo yang punya link; garis fokus kuning tidak terpotong.
- URL dicek 2026-12-05 dengan membuka setiap situs: Pertamina Geothermal Energy `pertaminapge.com` (tujuan redirect `pge.pertamina.com`), Hutama Karya `hutamakarya.com` (menolak request otomatis, 403, tetapi domain resmi), Raharja Energi Cepu `rec.co.id`, Asian Bearindo `asianbearindo.com`, Hasston `hasston.com`, ISTW `istw.co.id`, Rapid Harness `rapidharness.com` (software desain wiring harness, sponsor tim Formula Student), Warna Agung `warna-agung.com`.

**Catatan**
- Ruang Cipta belum diberi link: `ruangcipta.co.id` (studio interior) dan `ruangcipta.id` (bootcamp karier digital) tidak cocok dengan tagline di logo. Menunggu URL dari tim.

### 2026-12-05 — Animasi

**Selesai**
- Branch `feat/animations`. Dependency baru: `motion` 15 (motion.dev), dimuat lewat `LazyMotion` (`domAnimation`, mode `strict`).
- `src/components/motion/`: `MotionProvider`, `Reveal`, `Stagger`/`StaggerItem`, `LineReveal`, `CountUp`, `Parallax`, `WipeReveal`, `presets.ts` (easing, varian, kelas hover).
- Pemetaan per elemen:
  - Judul hero (`PageHero`, `HomeHero`, `StatementHero`) dan judul CTA Home: baris naik dari balik mask satu per satu; eyebrow, lead, tombol dan meta menyusul.
  - Foto banner hero: parallax (bergerak ¼ kecepatan scroll).
  - `SectionIntro`, kartu, daftar, spesifikasi, logo sponsor, FAQ, kanal kontak: naik dan memudar berurutan saat di-scroll.
  - Statistik Home dan About: angka menghitung naik (tahun hanya 25 langkah terakhir), nol di depan tetap.
  - Featured Car dan Our Story: foto tersingkap dari kiri ke kanan, lalu siku kuning / badge muncul.
  - Kaki Cerberus merah di Follow CTA masuk dari kanan; handle Instagram masuk dari kiri.
  - Team/404: kata besar naik, garis kuning dan merah memanjang (CSS `animate-grow-x`).
  - Galeri: tile foto muncul per baris, foto lightbox berganti dengan fade; dialog "All events" dan lightbox terbuka dengan fade (CSS `@starting-style`).
  - Menu mobile: link masuk berurutan dari kanan.
  - Hover: kartu (`cardHover`) naik 4 px dengan garis kuning; foto (`photoHover`) membesar 5%.
- Dicek di browser (1440 dan 390): judul hero teranimasi saat halaman dibuka; setelah halaman di-scroll sampai bawah, semua elemen tampil penuh di Home, About, Cars, Contact, Team, Sponsors, Gallery dan FSAE Japan; angka akhir statistik benar; tidak ada scroll horizontal di 390 px selama animasi.
- `npm run lint`, `typecheck`, `test`, `check:assets`, `build` lulus.

**Catatan**
- Elemen yang ter-clip penuh tidak pernah dianggap "terlihat" oleh IntersectionObserver. Karena itu `WipeReveal` dan `LineReveal` memasang pemicu scroll di pembungkus/mask yang tidak ter-clip. Bug ini sempat membuat judul "The pack keeps racing." di Home tidak muncul (dilaporkan user); diperbaiki, lalu semua halaman dicek ulang di 1440 dan 390 untuk opacity **dan** posisi (transform) yang tertahan: tidak ada.
- `Reveal` dengan geser horizontal memicu saat 1 px terlihat (kaki Cerberus di mobile awalnya hanya tampak ±16 px).
- Elemen yang dianimasikan saat di-scroll tersembunyi di HTML awal (opacity 0) sampai JavaScript jalan. Teks tetap ada di HTML untuk SEO.
- `prefers-reduced-motion` belum dicoba di browser (tidak bisa diemulasikan dari alat yang dipakai). Di kode: `MotionConfig reducedMotion="user"` mematikan gerak transform, `Parallax` dan `CountUp` memeriksa `useReducedMotion`, dan aturan CSS global mematikan animasi CSS.

### 2026-12-05 — Fase 3: galeri

**Selesai**
- `/gallery` (`39:1065` / `177:2302`): filter event, filter mobil, 5 grup event dengan 4 preview, paginasi (mobile 3 event per halaman), band Instagram (`39:1264`).
- `/gallery/[event]` untuk Grand Launch, JDMFest, OHU, ITB Insight, FSAE Japan: link kembali, header event, grid 4 kolom (desktop, 20 per halaman) / 2 kolom (mobile, 6 per halaman), paginasi.
- `Lightbox` (`94:1598` / `182:2404`): caption "CRT-02 · Grand Launch 1 / 14", panah berputar, ← → Esc, swipe di layar sentuh; foto potret memakai bingkai sempit seperti JDMFest 01 di Figma.
- Dialog "All events" (`199:1727` / `200:3267`).
- Data di `src/content/gallery.ts`: urutan event, deskripsi, foto yang disembunyikan, urutan foto FSAE Japan dan preview-nya. Tes baru: `src/content/gallery.test.ts`, `src/components/gallery/responsivePages.test.ts` (total 22 tes).
- Dicek di browser 1440 / 1024 / 768 / 390: tinggi section `/gallery` selisih ≤ 2 px dari Figma; dialog "All events" di y 83 setinggi 734 px (Figma 83 / 735); urutan foto tiap event cocok dengan Figma; tidak ada overflow horizontal.
- `npm run lint`, `typecheck`, `test`, `check:assets`, `build` lulus.

**Catatan**
- Paginasi beda per breakpoint (6 vs 20). Server tidak tahu ukuran layar, jadi semua foto event dirender dan CSS menampilkan halaman yang benar per breakpoint (`responsivePages.ts`). `?page=` dibaca di klien dengan `useSearchParams` di dalam `<Suspense>`; HTML prerender = halaman 1.
- Halaman event membaca `params` hanya di dalam `<Suspense>` (aturan "instant navigation" Next 16.3), supaya semua link event berbagi satu shell yang di-prefetch.
- Pil "Car: All cars" di Figma hanya tampilan; di situs dibuat menjadi filter sungguhan (`?car=`).
- Bug yang ditemukan: `<dialog>` modal dengan `h-auto` melebar setinggi layar (dialog modal `top:0; bottom:0`); pakai `h-fit`.
- Lightbox menampilkan foto utuh, tidak dipotong: foto landscape 3:2 jadi 1014×676 di layar 1440×900, sedangkan stage Figma 1200×676 memotong foto. Foto potret 507×676.
- Swipe hanya dites dengan event pointer sintetis (geser 120 px ke kiri/kanan mengubah 1/14 → 2/14 → 1/14), belum di ponsel sungguhan.
- URL event yang tidak ada (`/gallery/xyz`) menampilkan halaman 404, tetapi status HTTP-nya 200 karena `notFound()` dipanggil di dalam `<Suspense>`. Cek lagi di Fase 4 (SEO).

### 2026-12-05 — Revisi: pin peta Contact

**Selesai**
- Section "Visit" di `/contact`: peta embed sekarang memakai koordinat dari link Google Maps tim (`https://maps.app.goo.gl/VP18k3skXtEfqTY58`, tempat "Institut Teknologi Bandung", -6.8903617, 107.6101912), jadi hanya satu pin yang tampil. Tombol "Open in Google Maps" membuka link itu. Data di `src/content/contact.ts`.

**Catatan**
- Label tempat bawaan Google (kafe, gedung) tetap muncul di peta; menyembunyikannya butuh Maps Embed/JS API dengan API key.

### 2026-12-05 — Fase 2: halaman

**Selesai**
- Branch `feat/pages`. Keputusan user: Cars pakai viewer 3D (bukan render `r1`/`r2`), Team versi "Revealed Soon", form Contact tampilan saja.
- Home (`36:217` / `174:1602`): `HomeHero`, `HomeValues`, `StatList`, `FeaturedCar` (spesifikasi diambil dari `content/cars.ts`), `TapeDivider`, `FormulaStudent`, `Journey`, `GalleryTeaser`, `Partners`, `FollowCta`. Bentuk kaki Cerberus merah disimpan sebagai `public/images/brand/cerberus-leg.svg`.
- About, Cars, Team, Sponsors, Contact dan 404, plus komponen bersama baru: `EdgeFade`, `SectionIntro`, `StatList`, `CtaBand`, `DiagonalTile`, `StatementHero`, `SponsorGrid` (prop `compact` untuk Home), dan `src/lib/glow.ts` (`sectionGlow`, `glowBlueLeft`, `glowBlueRight`, `inkGlow`).
- `scripts/optimize-images.mjs`: path ekspor Figma diperbaiki ke `assets/` (sebelumnya `figma-exports`, sehingga aset brand dan sponsor dilewati tanpa pesan).
- Dicek di browser pada 1440 dan 390 px terhadap screenshot Figma: posisi section Home selisih paling banyak 7 px (desktop) dan 7 px (mobile). Tidak ada overflow horizontal di 390, 768, 1024 dan 1440.
- `npm run lint`, `typecheck`, `test` (11 tes), `check:assets`, `build` lulus.

**Catatan**
- Foto di Home dipetakan dari library Figma `curated/N` (urutan file Grand Launch, JDMFest, OHU; ITB Insight tidak termasuk): Values `curated/9, 26, 33`, Featured Car `curated/22`, Gallery Teaser `curated/12, 14, 19, 29, 32`.
- `StatList`: jarak baris di mobile diubah ke 24 px sesuai Figma (berlaku juga di About).
- Background Featured Car di Figma terikat ke variabel navy tetapi dirender hitam; dipakai warna ink `#07101F`, sesuai edge-fade di bawahnya.

### 2026-12-04 — Revisi: pita tape lebih lambat

**Selesai**
- `TapeDivider`: durasi animasi diatur per pita (merah 300 detik, kuning 200 detik per putaran), sebelumnya 60 detik untuk keduanya.
- Kecepatan turun dari sekitar 76–82 px/detik (merah) dan 49–53 px/detik (kuning) menjadi sekitar 14–16 px/detik untuk keduanya. Diukur di browser lewat pergeseran `transform` selama 2 detik.

**Catatan**
- Aturan git dari user dicatat di `CLAUDE.md`: format commit (`feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`), dan jangan push, membuat branch, atau membuat PR tanpa perintah atau tanpa bertanya.

### 2026-12-04 — Fase 1: fondasi UI

**Selesai**
- Desain dibaca dari Figma: Nav `34:214`, Nav Link `84:1170`, Button `33:215`, Eyebrow `33:224`, Footer `34:241`, Divider/Tape `133:1301`, hero About `38:437`, dan versi mobile `168:1454`, `168:1466`, `168:1506`, `169:1451`, `175:1784`.
- `src/components/layout/`: `Navbar` (fixed, efek kaca, link aktif dengan bar kuning, tombol "Contact us"), `MobileMenu` (`<dialog>` modal: Esc menutup, fokus kembali ke tombol menu, halaman di belakang tidak bisa di-scroll), `Footer`, `BrandLink`, `RacingStripe`. Ketiganya dipasang di `src/app/layout.tsx`, ditambah skip link "Skip to content".
- `src/components/ui/`: `ButtonLink`, `Eyebrow`, `Breadcrumb`, `PageHero`, `TapeDivider` (marquee; CSS menghentikannya kalau `prefers-reduced-motion`, belum dicoba di browser), `SocialLinks`, `BrandPattern`, `icons.tsx` (panah, dash, slash, TikTok, LinkedIn, YouTube, Instagram dari SVG Figma).
- Gaya teks Figma jadi utility Tailwind `type-*` di `globals.css` (ukuran mobile, lalu desktop mulai `md`).
- `src/content/site.ts`: nav desktop (6 link, Contact jadi tombol), `allPages` (7 link untuk footer dan menu mobile), `socials`, `isActivePath`.
- `src/lib/paginate.ts` (`paginate`, `parsePageParam`) + Vitest 5 (`npm test`, 11 tes), juga dijalankan di CI. `@types/node` dinaikkan ke `^24` karena syarat Vitest 5.
- Logo ikon putih: `public/images/brand/logo-icon-white.svg`.

**Hasil cek**
- lint, typecheck, test (11/11), check:assets, build lulus.
- Dicek di browser pada lebar 1440, 1024 dan 390: hero, tape dan footer cocok dengan Figma; menu mobile (Esc menutup, fokus kembali ke tombol menu, scroll terkunci); hover tombol primary (amber, jarak 18 px, bayangan kuning) dan hover link nav (putih + bar kuning 45%).
- `Breadcrumb` dan `BrandPattern` belum dipakai halaman mana pun. Keduanya dicek lewat halaman uji sementara di beranda, lalu beranda dikembalikan.
- Belum dicek di browser: animasi tape dengan `prefers-reduced-motion`, hover tombol outline dan outline-dark.
- Bug yang ditemukan dan diperbaiki:
  - Tombol "Contact us" ikut tampil di navbar mobile karena kelas `hidden` bentrok dengan `inline-flex`.
  - `BrandPattern` memakai z-index negatif, jadi tertutup latar parent yang tidak punya `isolate`. Sekarang tanpa z-index negatif.
  - Menu mobile punya `lg:hidden`: kalau jendela dilebarkan saat menu terbuka, menu jadi tak terlihat tapi halaman tetap terkunci. Kelas itu dihapus.
  - `priority` di `next/image` sudah deprecated di Next 16, diganti `preload` (hero) dan `loading="eager"` (logo).

**Catatan**
- LinkedIn dan YouTube belum punya URL di Figma, jadi belum ditampilkan (`href: null` di `site.ts`).
- Link nav ke halaman yang belum ada masih 404, dan prefetch Next mencatat error 404 di console. Ini akan hilang setelah Fase 2.
- Di menu mobile, halaman aktif diberi warna kuning (di Figma semua putih) supaya pengunjung tahu sedang di mana.

**Next**
- Fase 2: halaman Home, About, Cars, Team, Sponsors, Contact, 404.

### 2026-12-04 — CI GitHub Actions

**Selesai**
- Branch `ci/github-actions` (dibuat dari `docs/update-status`), workflow `.github/workflows/ci.yml`.
- Pemicu: setiap pull request dan setiap push ke `main`. Push baru ke branch yang sama membatalkan run sebelumnya.
- Langkah: `npm ci` (Node 24, cache npm) → `npm run lint` → `npm run typecheck` → `npm run check:assets` → `npm run build`.
- Action: `actions/checkout@v7`, `actions/setup-node@v7`. Izin token hanya `contents: read`.

**Catatan**
- CI tidak bisa menjalankan `npm run images` karena foto asli tidak ada di repo. Yang dicek hanya ukuran WebP yang sudah di-commit.
- PR CI diarahkan ke `docs/update-status`. Setelah PR #2 di-merge dan branch-nya dihapus, GitHub memindahkan arah PR ini ke `main`.

**Next**
- Jadikan CI syarat merge di pengaturan branch `main` (hanya admin repo). Per 2026-12-04 terhalang: fitur ini butuh repo publik atau GitHub Pro/Team.

### 2026-12-04 — Commit, push, PR #2

**Selesai**
- Halaman uji 3D `/dev/viewer` dan tombolnya di beranda dihapus. Komponen viewer tetap ada untuk halaman `/cars`.
- `PLAN.md` dan `PROGRESS.md` dipindah user ke `docs/`. Semua rujukan path sudah diperbarui.
- ESLint mengabaikan `docs/vault/.obsidian/**` (sebelumnya lint gagal karena kode plugin Obsidian).
- Git: commit awal `chore: initial commit from create-next-app` di `main`, lalu 10 commit conventional di branch `chore/project-setup`.
- Push ke GitHub dan PR #1 dibuat dengan `gh` (login `AgastyaTristan`). User menutup PR #1 tanpa merge dan menggantinya dengan PR #2 dari `docs/update-status` ke `main`, yang berisi semua commit setup ditambah update dokumentasi ini.
- `.claude/` dihentikan dari tracking git (`chore: stop tracking the .claude folder`).

**Catatan**
- Push pertama ditolak GitHub (GH007, email privat). User mematikan proteksi email di pengaturan GitHub, lalu push berhasil.
- `docs/vault/` ternyata sudah di-gitignore sebelum commit, jadi vault tidak ada di repo. User memutuskan vault dan `.claude/` tetap lokal. Judul commit `docs: add project plan, progress log and Obsidian vault` tidak sesuai isinya: commit itu hanya berisi `PLAN.md` dan `PROGRESS.md`.
- Repo belum punya CI. Pengecekan (lint, typecheck, check:assets, build) baru dijalankan di lokal.

**Next**
- Review dan merge PR #2.
- Fase 1: `Navbar`, `MobileMenu`, `Footer`, `TapeDivider`, `PageHero`, `Button`.

### 2026-12-03 — Cek koneksi Obsidian

**Hasil cek**
- Obsidian membuka vault `docs/vault` (10 catatan, `00 Index.md` ada). Plugin Local REST API v5.6.0, key baru diterima (`authenticated: true`).
- MCP plugin di `https://127.0.0.1:27124/mcp/`: initialize OK, 20 tool (`vault_list`, `vault_read`, `vault_write`, `vault_patch`, `search_query`, …).
- Port HTTP 27123 **mati** (ECONNREFUSED) → server `obsidian` di `.mcp.json` (yang memakai 27123) belum bisa tersambung. Server `cerberus-vault` memakai 27124, jadi seharusnya jalan.
- `.gitignore`: seluruh `docs/vault/.obsidian/plugins/` diabaikan (kode plugin + `data.json` berisi key).

**Next**
- User: nyalakan *Non-encrypted (HTTP) Server* di pengaturan Local REST API, lalu buka sesi Claude di folder repo dan setujui kedua server.

### 2026-12-03 — Server MCP `obsidian` (HTTP bawaan plugin)

**Selesai**
- Ditambahkan server `obsidian` (`type: http`) di `.mcp.json` sesuai config dari user, dengan dua perubahan:
  - Token diganti `Bearer ${OBSIDIAN_API_KEY}` supaya tidak ter-commit ke GitHub.
  - URL `http://127.0.0.1:27123/mcp/` (bisa di-override `OBSIDIAN_MCP_URL`), bukan `https://…:27124/mcp/`, karena sertifikat HTTPS plugin self-signed.
- Panduan `docs/vault/Obsidian MCP Setup.md` diperbarui (dua server, port, keamanan key).

**Hasil cek** (tanpa token)
- Plugin "Local REST API with MCP" aktif: `GET /` → 200 di port 27123 dan 27124.
- `POST /mcp/` tanpa token → 401 "Authorization required" di kedua port: endpoint ada.
- HTTPS dengan verifikasi sertifikat → `SELF_SIGNED_CERT_IN_CHAIN`.
- Belum diuji dengan token: menunggu `OBSIDIAN_API_KEY` diset user. Belum dicek vault mana yang sedang terbuka di Obsidian.

### 2026-12-03 — Ganti MCP vault ke obsidian-mcp-server

**Selesai**
- Atas permintaan user, `.mcp.json` diganti dari mcpvault ke `npx -y obsidian-mcp-server@3.9.0` (nama server tetap `cerberus-vault`).
- Env: `OBSIDIAN_API_KEY=${OBSIDIAN_API_KEY}` (dari environment user), `OBSIDIAN_BASE_URL` default `https://127.0.0.1:27124`, `OBSIDIAN_DELETE_ELICITATION=true`.
- `.gitignore`: `docs/vault/.obsidian/plugins/*/data.json` (tempat plugin menyimpan API key).
- Panduan setup baru: `docs/vault/Obsidian MCP Setup.md`. `CLAUDE.md`, `/update-progress`, dan vault memakai nama tool `obsidian_*`.

**Hasil cek**
- Server menyala (key dummy): `obsidian-mcp-server 3.9.0`, 12 tool `obsidian_*`.
- Akses ke isi vault **belum** diuji: butuh Obsidian terbuka dengan plugin Local REST API dan API key asli.

**Next**
- User: ikuti `docs/vault/Obsidian MCP Setup.md`, lalu buka sesi Claude di folder repo dan coba `obsidian_list_notes`.

### 2026-12-03 — MCP Obsidian vault

**Selesai**
- User memilih `@bitbonsai/mcpvault`. Ditambahkan `.mcp.json` dengan server `cerberus-vault`: `npx -y @bitbonsai/mcpvault@0.18.9 ./docs/vault` (versi dikunci, baca-tulis).
- Diuji lewat handshake MCP stdio: server `mcpvault 0.18.9`, 18 tool, `list_directory` menampilkan 9 catatan, `read_note` membaca `00 Index.md` beserta frontmatter.
- `CLAUDE.md`, `/update-progress`, dan vault diperbarui supaya memakai tool vault.

**Catatan**
- Saat sesi Claude pertama kali dibuka di folder repo, Claude Code meminta persetujuan untuk server proyek ini.
- Path vault relatif (`./docs/vault`), jadi server harus dijalankan dari root repo (default Claude Code untuk `.mcp.json` proyek).

### 2026-12-03 — Fase 0: init & setup

**Selesai**
- Membaca desain Figma (desktop `22:202`, mobile `167:1451`) dan sesi desain sebelumnya. Daftar route ↔ frame ada di `PLAN.md`.
- Memverifikasi foto banner tiap halaman dengan mencocokkan thumbnail Figma ke file lokal (7/7 cocok). Tabel di `docs/vault/Assets.md`.
- Membuat folder repo `ITB/Cerberus/Cerberus-ITB-Website` (permintaan user). Foto/model asli tetap di folder induk, tidak masuk repo.
- Scaffold Next.js 16.5.0 + React 19.3.1 + TypeScript + Tailwind 4 + ESLint (`create-next-app`), `git init -b main`, remote `origin`.
- Dependensi: three 0.187.0, @react-three/fiber 9.8.2, @react-three/drei 10.7.9, @types/three, sharp 0.35.6.
- Token warna GDV di `src/app/globals.css`, font stand-in (Unbounded / Lexend Exa / Montserrat) di `src/app/fonts.ts`, data situs di `src/content/site.ts`.
- Pipeline gambar `npm run images` (`scripts/optimize-images.mjs`):
  - 70 foto galeri → `public/images/gallery/` (terbesar 499.750 B, kualitas q77–q82, rotasi EXIF di-bake).
  - 7 banner → `public/images/banners/` (terbesar `team.webp` 842 kB).
  - 23 lainnya: livery CRT-01 (2), aset brand GDV (12), logo sponsor (9). Semua < 500 kB (terbesar `brand/contour-white.webp` 394 kB, lossless 2302 px).
  - Manifest galeri `src/data/gallery.generated.json` (5 event).
- `npm run check:assets` (`scripts/check-assets.mjs`) memastikan batas ukuran dan format WebP.
- Aset dari Figma (board GDV `32:225`, grid logo sponsor `40:1163`) disimpan di `assets/figma-exports/` (di dalam repo, supaya clone bisa membuat ulang) lalu dikonversi lossless.
- Viewer 3D: `public/models/crt-01.glb` (dari `CRT01_livery.glb`) dan `crt-02.glb`; komponen `src/components/three/CarViewer.tsx` + `CarViewerLazy.tsx`; dicek lewat halaman uji sementara (sudah dihapus), kedua mobil tampil, tidak ada error console.
- File Claude: `CLAUDE.md` (import `AGENTS.md` dari Next), `.claude/settings.json`, `.claude/launch.json`, command `/update-progress`, `/optimize-images`, `/build-page`.
- Dokumentasi: `PLAN.md`, file ini, Obsidian vault `docs/vault/` (9 catatan).

**Hasil cek**
- `npm run lint` ✅ · `npm run typecheck` ✅ · `npm run check:assets` ✅ · `npm run build` ✅ (3 route statis).

**Catatan**
- `typecheck` menjalankan `next typegen` dulu karena tipe global `LayoutProps` dibuat oleh Next.
- Zoom dengan roda mouse di viewer dimatikan; sebelumnya scroll halaman tertahan saat kursor di atas canvas.
- Console dev menampilkan peringatan `THREE.Clock` deprecated dari dalam R3F (bukan dari kode kita).
- Aset Figma (pattern, logo) di-encode WebP lossless di resolusi penuh; hanya `hex-banner` dan `stripe-banner` jatuh ke lossy q90 (masih resolusi penuh).
- Paginasi galeri dari Figma: desktop 20 foto per halaman, mobile 6. Desain memakai 67 dari 70 foto (lihat `docs/vault/Pages.md`).
- Cek WebGL di `CarViewerLazy` di-cache sekali per halaman (setiap cek membuat konteks WebGL baru).
- `npx -y` diblokir oleh mode izin Claude; inspeksi GLB dilakukan dengan script Python kecil.
- Memory Claude untuk folder induk `ITB/Cerberus` tidak otomatis terbaca saat sesi dibuka di folder repo; isi pentingnya sudah disalin ke `CLAUDE.md` dan vault.

**Next**
- Fase 1: `Navbar`, `MobileMenu`, `Footer`, `TapeDivider`, `PageHero`, `Button`, pattern background.
- Jawab Open Questions, lalu commit pertama + push.
