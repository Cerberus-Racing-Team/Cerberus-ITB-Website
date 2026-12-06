# PLAN — Website Cerberus Racing Team ITB (Next.js)

> **Untuk agent:** baca `CLAUDE.md` dulu, lalu file ini, lalu `PROGRESS.md`. Kerjakan per fase, centang `- [x]` di sini, dan catat hasilnya di `PROGRESS.md` (plus `docs/vault/` kalau vault ada di komputer ini; vault hanya lokal).

**Goal:** mengubah desain Figma "New 2026/2027 Design" (desktop + mobile) menjadi website produksi di Next.js + TypeScript, deploy di Vercel dengan domain dari Hostinger.

**Arsitektur:** situs statis (SSG) dengan App Router. Konten (event galeri, sponsor, mobil, tim) disimpan sebagai data TypeScript/JSON di repo, bukan CMS. Gambar dioptimasi sekali lewat script ke `public/images/` (WebP). Model 3D mobil ditampilkan dengan Three.js lewat React Three Fiber, dimuat hanya di klien.

**Tech stack (versi dicek 2026-12-03 via `npm view`):** Next.js 16.5 · React 19.3 · TypeScript (strict) · Tailwind CSS 4.3 · three 0.187 · @react-three/fiber 9.8 (peer React `>=19 <19.4`) · @react-three/drei 10.7 · sharp 0.35 (script gambar) · npm.

**Sumber desain:**
- Figma website `angbvO3ecbmdIM2cZ9qWov`: halaman desktop `22:202`, halaman mobile `167:1451`.
- Figma GDV (brand) `dJ91WFhLoh9PQxHVk6K3uT`, section `15:2647`.
- Sesi desain: "Cerberus Racing UI/UX Figma design".

---

## Keputusan yang sudah diambil

| Topik | Keputusan | Alasan |
|---|---|---|
| Root repo | Folder `ITB/Cerberus/Cerberus-ITB-Website` = root repo `Cerberus-Racing-Team/Cerberus-ITB-Website` | Permintaan user. Buka sesi Claude di folder ini supaya `CLAUDE.md` terbaca |
| File lokal | `docs/vault/` (Obsidian) dan `.claude/` di-gitignore, tidak di-commit | Keputusan user 2026-12-04 |
| Alur git | Satu branch per pekerjaan, PR ke `main`, format commit conventional (`feat`, `fix`, `docs`, `style`, `refactor`, `perf`, `test`, `chore`) | Permintaan user |
| Foto asli | Tetap di `../Gallery/` dan `../CRT/` (di luar repo, ±575 MB). Script membaca dari sana lewat env `ASSETS_SRC` (default `..`) | Yang masuk repo hanya hasil optimasi di `public/` |
| Rendering | SSG (semua halaman di-prerender) | Konten jarang berubah, cepat di Vercel |
| Styling | Tailwind v4, token warna/font di `@theme` pada `src/app/globals.css` | Token sama persis dengan variabel Figma "Cerberus GDV" |
| 3D | `CRT01_livery.glb` (CRT-01) dan `CRT02_livery.glb` (CRT-02, sejak 2026-12-05), disalin apa adanya ke `public/models/` | CRT-01 meshopt, CRT-02 Draco (decoder lokal di `public/draco/`); tekstur WebP termasuk livery |
| Decoder 3D | Meshopt decoder dari bundle `three-stdlib` (lewat drei), tidak ada CDN | File terpilih tidak memakai Draco |
| Font | Stand-in Google Fonts dulu: Unbounded (ganti PROGO), Lexend Exa Light (ganti Tussilago), Montserrat Medium (body) | Lisensi web PROGO/Tussilago belum jelas, lihat Open Questions |
| Galeri | Manifest dibuat otomatis oleh script (`src/data/gallery.generated.json`) | Tambah event = tambah folder + jalankan script |

## Global constraints

- Gambar galeri: `.webp`, **≤ 500.000 byte** per file.
- Gambar banner (hero tiap halaman): `.webp`, **≤ 1.000.000 byte** per file.
- Gambar lain (brand, sponsor, livery, dll): `.webp`, target **< 500.000 byte**.
- Rotasi EXIF wajib di-"bake" lalu metadata dihapus (banyak JPEG punya tag orientasi 274).
- Kualitas WebP tidak boleh turun di bawah q70; kalau masih kebesaran, kecilkan dimensi.
- Palet GDV: `#0E1F3D` navy, `#092B75` blue, `#B93326` red, `#66170F` maroon, `#FCD816` yellow, `#FBBB30` amber, `#FFFFFF`.
- Breakpoint desain: desktop 1440 px, mobile 390 px.
- Teks UI dalam bahasa Inggris (mengikuti Figma).

## Pemetaan banner (sudah diverifikasi dengan thumbnail Figma ↔ file lokal)

| Halaman | Figma | File sumber | Output |
|---|---|---|---|
| Home | `curated/23` | `../Gallery/CRT-02/JDMFest/SHL00021.JPG` | `public/images/banners/home.webp` |
| About | `curated/13` | `../Gallery/CRT-02/Grand Launch/PDA09265.JPG` | `banners/about.webp` |
| Cars | `curated/28` | `../Gallery/CRT-02/JDMFest/SHL00129.JPG` | `banners/cars.webp` |
| Team | `curated/34` | `../Gallery/CRT-02/OHU/Salinan SHL09703.JPG` | `banners/team.webp` |
| Gallery + semua halaman event | `curated/6` | `../Gallery/CRT-02/Grand Launch/PDA08912.JPG` | `banners/gallery.webp` |
| Sponsors | `curated/2` | `../Gallery/CRT-02/Grand Launch/DSCF9647.JPG` | `banners/sponsors.webp` |
| Contact | `curated/36` | `../Gallery/CRT-02/OHU/Salinan SHL09713.JPG` | `banners/contact.webp` |

Indeks `curated/N` = urutan file terurut: Grand Launch 0–15, JDMFest 16–30, OHU 31–36. Indeks `crt01/NN` (FSAE Japan) **tidak** mengikuti urutan file (ada celah 02, 04, 13), jadi urutan foto FSAE Japan di situs tidak harus sama dengan Figma.

## Struktur folder

```
ITB/Cerberus/
├── Gallery/  CRT/            # foto & model asli (di luar repo, lokal saja)
└── Cerberus-ITB-Website/     # ← root repo
├── CLAUDE.md               # aturan kerja untuk Claude
├── .claude/                # settings + slash command (lokal, gitignored)
├── .mcp.json               # server MCP Obsidian (lokal saja, di-gitignore)
├── docs/
│   ├── PLAN.md             # file ini
│   ├── PROGRESS.md         # log progres
│   └── vault/              # Obsidian vault (lokal, gitignored)
├── assets/{brand,sponsors}/  # PNG dari Figma (brand, sponsors) → sumber npm run images
├── scripts/
│   ├── optimize-images.mjs # JPEG/PNG → WebP + manifest galeri
│   └── check-assets.mjs    # cek batas ukuran file
├── public/
│   ├── images/{banners,gallery,brand,sponsors,cars}/
│   ├── models/{crt-01.glb,crt-02.glb}
│   └── draco/               # decoder Draco lokal
└── src/
    ├── app/                # route App Router
    ├── components/
    │   ├── layout/         # Navbar, Footer, MobileMenu
    │   ├── ui/             # Button, TapeDivider, SectionHeading, dll
    │   ├── sections/       # bagian per halaman (home/, about/, ...)
    │   ├── gallery/        # GalleryGrid, Lightbox, EventFilter, Pagination
    │   └── three/          # CarViewer (client), CarModel
    ├── content/            # data statis: site.ts, cars.ts, sponsors.ts, events.ts, team.ts
    ├── data/               # file hasil generate (gallery.generated.json)
    └── lib/                # helper (paginate, cn, dll)
```

## Route

| Route | Figma desktop | Figma mobile |
|---|---|---|
| `/` | Home `36:217` | `174:1602` |
| `/about` | About `38:436` | `175:1783` |
| `/cars` | Cars `38:639` | `174:2307` |
| `/team` | Team `39:690` / Revealed Soon `145:1602` | `193:2943` / `176:1783` |
| `/gallery` | Gallery `39:1065`, All events `199:1727` | `177:2302`, `200:3334`, `200:3267` |
| `/gallery/[event]` | Grand Launch `81:900`, JDMFest `81:1121`, OHU `81:1342`, ITB Insight `203:1889`, FSAE Japan `117:1488` + page 2 `199:1845` | `178:*`, `200:*`, `204:3990` |
| `/sponsors` | Sponsors `40:1108` | `176:2205` |
| `/contact` | Contact `40:1328` | `176:2405` |
| 404 | `115:1155` | `178:2049` |

Lightbox: frame `Lightbox / <event> / NN` (desktop) dan `Lightbox Mobile / …` (mobile) → satu komponen client `Lightbox` dengan panah, keyboard (←/→/Esc) dan swipe.

---

## Fase 0 — Init & setup (sesi ini)

- [x] Baca desain Figma + verifikasi pemetaan banner
- [x] Tulis `PLAN.md`
- [x] Scaffold Next.js 16.5 + TS + Tailwind + ESLint di `Cerberus-ITB-Website/`, `git init -b main`, remote `origin` ke GitHub
- [x] `.gitignore` tambahan: state Obsidian per-user, `.claude/settings.local.json`
- [x] Struktur folder `src/` sesuai di atas, token GDV di `globals.css`, font stand-in di `src/app/fonts.ts`
- [x] `CLAUDE.md` + `.claude/settings.json` + slash command `/update-progress`, `/optimize-images`, `/build-page`
- [x] `scripts/optimize-images.mjs` + `scripts/check-assets.mjs`, jalankan: 70 foto galeri, 7 banner, livery
- [x] Ekspor aset brand GDV + 9 logo sponsor dari Figma (disimpan di `assets/brand` dan `assets/sponsors`, encode lossless) ke `public/images/{brand,sponsors}` (WebP, alpha dipertahankan)
- [x] Salin GLB ke `public/models/`, komponen `CarViewer` (R3F, client-only). Halaman uji sementara sudah dihapus; viewer dipasang di `/cars` (Fase 2)
- [x] `PROGRESS.md` + Obsidian vault `docs/vault/` (vault lokal saja) + server MCP Obsidian di `.mcp.json`
- [x] Commit awal di `main`, pekerjaan Fase 0 di branch `chore/project-setup`, push. PR #1 ditutup user; diganti PR #2 (`docs/update-status` → `main`)
- [ ] Review & merge PR #2
- [x] `npm run build`, `npm run lint`, `npm run typecheck` lulus; viewer tampil tanpa error console

## Fase 1 — Fondasi UI

- [x] Komponen layout: `Navbar` (glass, fixed; link aktif pakai bar kuning), `MobileMenu` (`<dialog>` modal, overlay `169:1451`), `Footer` (`34:241` / `168:1466`), `BrandLink`, `RacingStripe`
- [x] UI dasar: `ButtonLink` (primary, outline, outline-muted, outline-dark + hover dari Figma), `Eyebrow`, `Breadcrumb`, `TapeDivider` (`133:1301` / `168:1506`, marquee), `PageHero` (`38:437` / `175:1784`), `SocialLinks`, ikon di `ui/icons.tsx`. `SectionHeading` tidak dibuat: judul section beda-beda per halaman, dibuat di Fase 2 memakai `Eyebrow` + kelas `type-*`
- [x] Pattern brand: komponen `BrandPattern` (checker, checker-fade, diagonal, contour) + gaya teks Figma sebagai utility `type-h1`, `type-lead`, `type-eyebrow`, `type-label`, `type-nav`, `type-small`, `type-accent-h3` di `globals.css`
- [x] Vitest 5 (`npm test`): `paginate`, `parsePageParam`, `isActivePath` (11 tes)
- [x] Langkah `npm test` di CI (`.github/workflows/ci.yml`)

## Fase 2 — Halaman

Dibuat di branch `feat/pages`, sudah di-merge ke `main` lewat PR #8.

- [x] Home (`36:217` / `174:1602`): hero 900 px, Values (3 kartu foto), Stats, Featured Car, Formula Student, Journey, Gallery Teaser, Partners, Follow CTA. Komponen di `src/components/sections/home/`, teks di `src/content/home.ts`
- [x] About (`38:436` / `175:1783`)
- [x] Cars: CRT-02 lalu CRT-01, `CarViewer` menggantikan render `curated/r1`/`r2` (keputusan user 2026-12-05)
- [x] Team: versi "Revealed Soon" (`StatementHero`). Flag `teamRevealed` ada di `content/team.ts`, tapi UI roster lengkap **belum dibuat**
- [x] Sponsors (9 logo). Section "Why Partner" disembunyikan di Figma dan tidak ada di mobile, jadi tidak dibuat
- [x] Contact (peta Google Maps embed; FAQ `<details>`)
- [x] Form kontak mengirim email ke tim lewat Server Action + Resend (keputusan user 2026-12-06); butuh `RESEND_API_KEY` di `.env.local` / Vercel
- [x] 404 (`not-found.tsx`)
- [ ] Roster Team lengkap (saat `teamRevealed = true`)
- [ ] Isi asli: jumlah anggota (Home Stats masih "XX+" seperti Figma), jawaban FAQ "Where can I follow the team?" (masih placeholder)
- [x] URL LinkedIn dan YouTube (dari user, 2026-12-05); FAQ "Can I visit the workshop?" dihapus atas permintaan user
- [x] Logo sponsor bisa diklik ke website masing-masing (9 dari 9; Ruang Cipta `ciptadijaya.com` dari user)

## Fase 3 — Galeri

Branch `feat/gallery` (dari `main` setelah PR #8 di-merge).

- [x] `/gallery`: filter (All events, 3 event, "More events +", Car), grup per event dengan 4 foto preview + "See all photos", band Instagram. Mobile: 3 event per halaman (Figma "Page 2" `200:3334`)
- [x] `/gallery/[event]` dengan `generateStaticParams` (5 event diprerender), paginasi desktop 20 / mobile 6 lewat `?page=` (di luar jangkauan → halaman 1). Foto yang tidak dipakai desain disembunyikan lewat `hiddenSources` di `src/content/gallery.ts`
- [x] `Lightbox` (`<dialog>`, panah berputar, ← → Esc, swipe, fokus kembali ke foto)
- [x] Dialog "All events" (`199:1727` / `200:3267`, layar penuh di mobile)
- [x] Filter mobil ("Car": All cars / CRT-02 / CRT-01, `?car=`). Di Figma hanya pil statis; dibuat berfungsi
- [x] Urutan foto FSAE Japan dan 4 preview-nya mengikuti Figma (bukan urutan file); event lain sudah sama dengan urutan file

## Animasi (permintaan user, 2026-12-05)

Branch `feat/animations` (dari `main` setelah PR #9). Figma tidak punya spesifikasi animasi; gaya dipilih per elemen.

- [x] Library `motion` (motion.dev) lewat `LazyMotion` + `MotionConfig reducedMotion="user"` di root layout
- [x] Judul hero (semua halaman, Team/404, CTA Home): baris masuk dari balik mask satu per satu; eyebrow, lead dan tombol menyusul
- [x] Section: judul + eyebrow naik saat di-scroll (`SectionIntro`), daftar dan kartu muncul berurutan (`Stagger`)
- [x] Angka statistik menghitung naik (Home, About); "XX+" tetap teks
- [x] Parallax ringan di foto banner hero
- [x] Foto fitur (Featured Car, Our Story) tersingkap dari kiri ke kanan; kaki Cerberus di CTA masuk dari kanan
- [x] Hover: kartu naik sedikit dengan garis kuning, foto membesar pelan
- [x] Galeri: tile foto muncul per baris, foto lightbox berganti dengan fade; dialog terbuka dengan fade (CSS `@starting-style`); link menu mobile masuk berurutan

## Fase 4 — Kualitas & SEO

- [x] CI GitHub Actions (`.github/workflows/ci.yml`): lint, typecheck, test, check:assets, build di setiap PR dan push ke `main`
- [x] Jadikan CI syarat merge: proteksi branch `main` aktif sejak repo publik (2026-12-06)
- [x] Favicon dari logo GDV: tanda Cerberus putih di kotak navy (`npm run icons` → `src/app/icon.svg`, `favicon.ico` 16/32/48, `apple-icon.png` 180)
- [x] Header keamanan + Content-Security-Policy (`next.config.ts`); rate limit dan anti-spam form kontak; Dependabot mingguan (npm + GitHub Actions)
- [ ] Nyalakan Dependabot alerts + security updates di Settings repo (butuh admin repo)
- [x] Metadata per halaman (`pageMetadata` di `src/lib/seo.ts`: canonical, Open Graph, X card), gambar pratinjau link (`npm run og-image`), `sitemap.ts`, `robots.ts`. `NEXT_PUBLIC_SITE_URL` diisi setelah domain aktif
- [x] 404 sungguhan untuk event galeri yang tidak ada (`src/proxy.ts`)
- [x] Audit aksesibilitas: axe (WCAG 2.1 A/AA + best practice) di semua halaman, dialog, menu mobile, form error → 0 masalah setelah perbaikan kontras; fokus keyboard dicek dengan Tab sungguhan
- [x] Lighthouse mobile (build produksi, throttling nyata): performa 95–97, aksesibilitas/best practices/SEO 100 di semua halaman. Mode simulasi (sama dengan PageSpeed Insights): 82–88, Cars 69 (three.js)
- [x] `prefers-reduced-motion` dicek di Chrome dengan `--force-prefers-reduced-motion`: tape berhenti, parallax mati, angka langsung final; rotasi 3D dimatikan di kode (tidak bisa diukur headless)
- [ ] Opsional: turunkan JS awal / muat viewer 3D setelah interaksi kalau skor PageSpeed Insights (simulasi) perlu ≥ 90

## Fase 5 — Deploy

Panduan langkah demi langkah: `docs/DEPLOY.md`. Semua akun layanan memakai akun tim Cerberus (`cerberusracingitb@gmail.com`), bukan akun pribadi (keputusan user 2026-12-06).

- [x] Riwayat git dicek bersih dari secret (2026-12-06), syarat sebelum repo dibuat publik
- [x] Node 24 dikunci untuk Vercel (`engines` di `package.json`, sama dengan CI)
- [x] Panduan deploy `docs/DEPLOY.md` (Vercel, DNS Hostinger, Resend)
- [ ] Merge PR #19 (Fase 4) ke `main`
- [x] Repo dibuat publik 2026-12-06 lewat `gh` (paket Hobby Vercel tidak bisa deploy repo privat milik organisasi)
- [ ] Akun Vercel tim + import proyek, env `RESEND_API_KEY` dan `NEXT_PUBLIC_SITE_URL=https://cerberusracingitb.com`
- [ ] Domain `cerberusracingitb.com` (apex) + `www` → apex, DNS di hPanel Hostinger (nameserver tetap di Hostinger)
- [ ] Resend: akun tim, verifikasi domain, `CONTACT_FROM=Cerberus Website <noreply@cerberusracingitb.com>`
- [ ] Cek setelah live (daftar di `docs/DEPLOY.md` bagian 6)
- [x] Proteksi branch `main` + Dependabot alerts/security updates + secret scanning + push protection (2026-12-06)
- [x] VPS Hostinger: tidak dibutuhkan. Satu-satunya kode server (Server Action form kontak) jalan di Vercel

---

## Review focus (yang paling mungkin bikin bug)

1. Foto potret (ITB Insight, beberapa JDMFest) tampil miring kalau rotasi EXIF tidak di-bake → script wajib `rotate()` sebelum resize.
2. Nama file berspasi / "Copy of" / "Salinan" → slug harus unik dan URL-safe; dua file dengan nama mirip (`SHL00023` & `Copy of SHL00023`) tidak boleh saling timpa.
3. Model 3D ±6–7 MB: harus lazy-load dengan fallback (poster `CRT01_livery_preview`), tidak memblokir LCP, dan tidak crash di perangkat tanpa WebGL.
4. Lightbox: Esc menutup, fokus kembali ke thumbnail, scroll body terkunci, panah berputar dari foto terakhir ke pertama.
5. ~~Paginasi galeri: `?page=` di luar jangkauan~~ — diputuskan 2026-12-05: kembali ke halaman 1 (halaman yang sama bisa valid di mobile dan tidak di desktop).

## Open questions (untuk user)

1. **Font:** boleh pakai file PROGO & Tussilago untuk web (lisensi webfont)? Kalau ya, taruh `.woff2` di `src/app/fonts/` dan ganti stand-in.
2. ~~**Obsidian MCP**~~ — selesai 2026-12-03: server `obsidian` (MCP bawaan plugin Local REST API) + `cerberus-vault` (`obsidian-mcp-server`) di `.mcp.json`.
3. ~~**Render mobil `r1`/`r2`**~~ — dijawab 2026-12-05: pakai viewer 3D.
4. ~~**Form kontak**~~ — diputuskan 2026-12-06: Server Action + Resend. Tinggal user membuat akun Resend (sebaiknya dengan email tim) dan mengisi `RESEND_API_KEY`.
6. **Jumlah anggota aktif** untuk Home Stats (Figma: "XX+"), dan jawaban FAQ "Where can I follow the team?".
7. ~~**Website Ruang Cipta**~~ — dijawab 2026-12-05: `https://www.ciptadijaya.com/`.
5. ~~**Push ke GitHub**~~ — selesai 2026-12-04: `main`, `chore/project-setup` dan `docs/update-status` di-push, PR #2 ke `main` terbuka.
