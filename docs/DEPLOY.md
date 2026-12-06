# DEPLOY — cerberusracingitb.com

Panduan deploy situs ke Vercel dengan domain dari Hostinger. Semua akun layanan (Vercel, Resend) memakai **akun tim Cerberus** (`cerberusracingitb@gmail.com`), bukan akun pribadi anggota, supaya situs tetap jalan saat pengurus berganti.

Ringkasnya: kode di GitHub → Vercel membangun dan menyajikan situs → domain tetap terdaftar di Hostinger, DNS-nya diarahkan ke Vercel → form kontak mengirim email lewat Resend.

## 0. Prasyarat

- Repo `Cerberus-Racing-Team/Cerberus-ITB-Website` **publik**. Paket gratis Vercel (Hobby) tidak bisa deploy repo privat milik organisasi GitHub.
- PR yang ingin ikut rilis sudah di-merge ke `main`, dan CI di `main` hijau.
- Akses ke: akun GitHub yang menjadi admin organisasi `Cerberus-Racing-Team`, hPanel Hostinger tempat domain `cerberusracingitb.com` terdaftar, dan Gmail tim.

## 1. Akun Vercel tim

1. Buka vercel.com → Sign Up → pilih **Hobby** → **Continue with Email**, isi `cerberusracingitb@gmail.com`, lalu verifikasi dari Gmail tim.
   - Kalau tim punya akun GitHub sendiri (bukan akun pribadi), boleh juga "Continue with GitHub" memakai akun itu.
2. Di Account Settings → Authentication, hubungkan GitHub. Saat GitHub meminta instalasi **Vercel GitHub App**, pilih organisasi `Cerberus-Racing-Team` dan batasi ke repo `Cerberus-ITB-Website` saja ("Only select repositories").
   - Pemasangan app di organisasi harus disetujui admin organisasi.

## 2. Import proyek

1. Vercel → Add New… → Project → pilih `Cerberus-ITB-Website` → Import.
2. Framework: Next.js (terdeteksi otomatis). Build command, output, dan install command biarkan default.
3. Node.js: dibaca dari `"engines": { "node": "24.x" }` di `package.json` (sama dengan CI). Tidak perlu diubah di Settings.
4. Environment Variables (centang **Production** dan **Preview**):

   | Nama | Nilai | Keterangan |
   | --- | --- | --- |
   | `RESEND_API_KEY` | key dari akun Resend tim (langkah 4) | wajib agar form kontak terkirim |
   | `NEXT_PUBLIC_SITE_URL` | `https://cerberusracingitb.com` | canonical, Open Graph, sitemap, robots; isi **Production** saja |
   | `CONTACT_FROM` | `Cerberus Website <noreply@cerberusracingitb.com>` | isi setelah domain terverifikasi di Resend (langkah 5) |
   | `CONTACT_TO` | (kosongkan) | default `cerberusracingitb@gmail.com` |

   API key hanya dimasukkan di dashboard Vercel, tidak pernah ke file di repo.
5. Deploy. Situs pertama tampil di `https://<nama-proyek>.vercel.app`. Cek cepat: semua halaman terbuka, model 3D di Cars tampil, galeri dan lightbox jalan.

Setelah ini setiap push ke `main` otomatis deploy ke produksi, dan setiap PR mendapat URL preview sendiri.

## 3. Domain dari Hostinger

Domain tetap terdaftar dan diperpanjang di Hostinger. Nameserver **tidak** dipindah; cukup ubah record DNS.

1. Vercel → Project → Settings → Domains → tambahkan `cerberusracingitb.com`. Pilih opsi yang mengalihkan `www.cerberusracingitb.com` ke apex (atau tambahkan `www` lalu set Redirect ke `cerberusracingitb.com`, 308).
2. Vercel menampilkan record yang harus dibuat. **Salin nilainya dari layar Vercel**, karena bisa berbeda per proyek. Biasanya:
   - `A` · nama `@` · nilai IP dari Vercel
   - `CNAME` · nama `www` · nilai `…vercel-dns…` dari Vercel
3. hPanel Hostinger → Domains → `cerberusracingitb.com` → DNS / Nameservers → DNS records:
   - Hapus record `A @` dan `CNAME www` (atau `ALIAS`/`A www`) lama yang mengarah ke hosting/parking Hostinger. Hanya boleh ada satu record `A @` (milik Vercel).
   - Tambahkan dua record dari langkah 2. TTL boleh default.
   - **Jangan sentuh** record `MX`, `TXT` SPF/DKIM email Hostinger, atau record lain yang tidak berhubungan dengan web.
4. Tunggu sampai status domain di Vercel menjadi "Valid Configuration" (biasanya beberapa menit, maksimal ~48 jam). Sertifikat HTTPS dibuat otomatis oleh Vercel.
5. Kalau Hostinger sebelumnya menyajikan situs lama di paket Web Hosting, setelah DNS pindah situs lama tidak lagi diakses. Paket hosting itu tidak dibutuhkan oleh situs ini.

## 4. Resend (email form kontak)

1. Buat akun di resend.com dengan `cerberusracingitb@gmail.com`.
2. API Keys → Create API Key → permission **Sending access**, domain: semua (atau `cerberusracingitb.com` setelah langkah 5). Salin ke `RESEND_API_KEY` di Vercel.
3. Selama domain belum terverifikasi, pengirim default `onboarding@resend.dev` hanya bisa mengirim ke email pemilik akun Resend. Karena akunnya `cerberusracingitb@gmail.com` (= tujuan default), form sudah bisa dipakai sejak deploy pertama.

## 5. Verifikasi domain di Resend (disarankan)

Agar email datang dari `noreply@cerberusracingitb.com` dan tidak masuk spam:

1. Resend → Domains → Add Domain → `cerberusracingitb.com`, region terdekat (mis. Tokyo `ap-northeast-1`).
2. Resend menampilkan record DNS (salin nilainya dari layar Resend), biasanya:
   - `TXT` `resend._domainkey` (DKIM)
   - `MX` `send` dan `TXT` `send` (SPF untuk subdomain pengirim)
   - opsional `TXT` `_dmarc` (mis. `v=DMARC1; p=none;`); kalau sudah ada `_dmarc` dari Hostinger, jangan buat yang kedua.
3. Tambahkan di hPanel DNS. Record ini memakai subdomain `send` dan `resend._domainkey`, jadi tidak bentrok dengan email Hostinger di domain utama.
4. Setelah status "Verified", isi `CONTACT_FROM` di Vercel lalu Redeploy (Deployments → … → Redeploy). Env var baru hanya berlaku di deploy berikutnya.

## 6. Cek setelah live

- `https://cerberusracingitb.com` terbuka dengan gembok HTTPS; `http://` dan `www.` dialihkan ke sana.
- `https://cerberusracingitb.com/sitemap.xml` dan `/robots.txt` memakai domain asli (bukan `vercel.app`).
- Kirim pesan uji dari `/contact`; email masuk ke `cerberusracingitb@gmail.com`, Reply mengarah ke email pengirim.
- `/gallery/tidak-ada` menjawab 404.
- Tempel link situs di WhatsApp/LinkedIn: gambar pratinjau muncul.
- Console browser bersih (tidak ada pelanggaran CSP).
- Opsional: daftarkan domain di Google Search Console (verifikasi lewat `TXT` di hPanel) dan kirim `sitemap.xml`.

## Pengaturan GitHub (sudah aktif sejak 2026-12-06)

- Proteksi branch `main`: wajib lewat PR, wajib CI `Lint, typecheck, test, assets, build` hijau, tanpa force push. Admin masih bisa melewati aturan untuk keadaan darurat.
- Dependabot alerts + security updates, secret scanning + push protection (push yang berisi API key ditolak GitHub).

## Kalau ada masalah

- **Build gagal di Vercel tetapi lolos lokal:** cek log build; pastikan gambar hasil `npm run images` sudah di-commit (Vercel tidak punya foto asli).
- **Form menjawab gagal:** cek `RESEND_API_KEY` di Vercel (Production), log di Vercel → Logs, dan Resend → Emails.
- **Domain "Invalid Configuration":** masih ada record `A @` lama di hPanel, atau propagasi belum selesai.
- **Rollback:** Vercel → Deployments → pilih deploy lama → Promote to Production.
