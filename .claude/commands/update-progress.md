---
description: Catat progres sesi ini ke docs/PLAN.md, docs/PROGRESS.md dan Obsidian vault
---

Perbarui dokumentasi proyek berdasarkan pekerjaan di sesi ini:

1. Jalankan `git status` dan `git diff --stat` untuk melihat apa yang berubah.
2. `docs/PLAN.md`: centang (`- [x]`) item yang benar-benar selesai. Jangan centang yang belum diverifikasi.
3. `docs/PROGRESS.md`: tambah entri di paling atas bagian "Log" dengan format:
   `### YYYY-MM-DD — <judul singkat>` lalu poin "Selesai", "Belum/next", "Catatan" (keputusan, masalah, angka hasil cek).
   Perbarui juga bagian "Status sekarang".
4. `docs/vault/` (pakai tool MCP `cerberus-vault` kalau tersedia, mis. `obsidian_patch_note`, `obsidian_manage_frontmatter`; kalau Obsidian tidak terbuka, edit file markdown langsung): perbarui catatan yang relevan (mis. `Assets.md`, `3D Viewer.md`, `Pages/<Halaman>.md`). Buat catatan baru kalau topiknya baru, dan tautkan dari `00 Index.md` dengan `[[wikilink]]`.
5. Tulis dalam bahasa Indonesia yang sederhana. Sebut path file dan perintah yang persis, supaya sesi Claude berikutnya bisa langsung lanjut.

$ARGUMENTS
