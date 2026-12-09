# Janur Digital Undangan

## Isi folder
- `index.html` — halaman brand (katalog + tombol pesan WA)
- `tema/` — mesin & desain undangan. **Jangan diubah per klien.**
- `contoh-jawa/` — undangan contoh untuk ditunjukkan ke calon klien
- `_baru/` — cetakan kosong untuk klien baru
- `admin/link-tamu.html` — pembuat link + pesan WA per tamu

## Pasang sekali (gratis, GitHub Pages)
1. Buat akun GitHub dengan username `janurdigital`.
2. Buat repository baru bernama **`janurdigital.github.io`** (Public).
3. Upload semua isi folder ini (Add file → Upload files). Pertahankan susunan foldernya.
4. Settings → Pages → Source: *Deploy from a branch*, branch `main`, folder `/ (root)` → Save.
5. Tunggu 1–2 menit. Situs aktif di `https://janurdigital.github.io`

## Klien baru (±10 menit)
1. Buat folder baru, nama pendek tanpa spasi, misalnya `agung-resa`.
2. Salin `_baru/index.html` dan `_baru/data.js` ke folder itu.
3. Edit `data.js`, isi dari hasil form WA klien.
4. Foto/musik (opsional): upload ke folder yang sama, tulis namanya di `data.js` (misalnya `"sampul.jpg"`).
5. Commit. Undangan aktif di `https://janurdigital.github.io/agung-resa/`
6. Buka `https://janurdigital.github.io/admin/link-tamu.html`, tempel link + daftar tamu, kirim per WA.

## Aturan cek sebelum kirim ke klien
- Nama, gelar, nama orang tua sesuai form
- Hari & tanggal (hari dihitung otomatis dari tanggal)
- Tombol Maps membuka lokasi yang benar
- Nomor rekening & nama pemilik
- Nomor WA konfirmasi kehadiran
- Musik hanya pakai yang bebas royalti
