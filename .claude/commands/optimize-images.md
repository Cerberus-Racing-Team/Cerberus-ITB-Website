---
description: Konversi foto asli ke WebP dan cek batas ukuran
---

1. Pastikan foto baru sudah ada di folder induk: `../Gallery/<CRT-xx>/<Nama Event>/` atau `../CRT/`. Ekspor Figma masuk ke `assets/figma-exports/<grup>/` di dalam repo.
2. Jalankan `npm run images` (tambahkan `-- --force` kalau ingin membuat ulang semua).
3. Jalankan `npm run check:assets`. Harus "All images within limits."
4. Kalau ada event baru, tambahkan judul dan deskripsinya di `src/content/` dan catat di `docs/vault/Assets.md`.
5. Laporkan jumlah file per folder dan file terbesar.

$ARGUMENTS
