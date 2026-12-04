---
description: Bangun satu halaman dari Figma (desktop + mobile)
argument-hint: <route, mis. /about>
---

Bangun halaman `$ARGUMENTS` dari desain Figma.

1. Cari node id desktop dan mobile untuk route ini di tabel "Route" di `docs/PLAN.md`.
2. Ambil desain dengan Figma MCP (`get_design_context` untuk frame desktop dan mobile, file `angbvO3ecbmdIM2cZ9qWov`). Kode dari Figma hanya referensi: ubah ke komponen proyek, token Tailwind (`bg-navy`, `font-display`, …) dan gambar dari `public/images/`.
3. Pakai ulang komponen di `src/components/{layout,ui}` sebelum membuat yang baru. Bagian khusus halaman masuk ke `src/components/sections/<halaman>/`.
4. Teks UI diambil persis dari Figma, simpan di `src/content/` kalau dipakai di lebih dari satu tempat.
5. Cek di browser pada lebar 1440 dan 390, bandingkan dengan screenshot Figma.
6. Jalankan `npm run lint && npm run typecheck && npm run build`.
7. Jalankan `/update-progress`.
