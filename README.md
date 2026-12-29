# RawatPro landing page

Situs statis, tanpa proses build. Buka `index.html` di browser untuk melihatnya.

## Sebelum dipublikasikan

1. Isi `WHATSAPP` di baris 2 `assets/script.js`. Selama kosong, formulir demo tidak bisa mengirim.
2. Cek harga dan biaya setup di `index.html`, bagian `id="harga"`.
3. Pastikan Yuzana mengizinkan namanya disebut (bagian `class="wrap proof"`).

## Upload ke GitHub Pages

1. Buat repository baru di GitHub, misalnya `rawatpro`.
2. Pilih **Add file > Upload files**, lalu seret `index.html`, `README.md`, dan folder `assets`. Klik **Commit changes**.
3. Buka **Settings > Pages**. Source: **Deploy from a branch**, branch **main**, folder **/ (root)**, lalu **Save**.
4. Alamat situs akan muncul di halaman yang sama.

## Menyambungkan rawatpro.com

Lakukan setelah domain dibeli: isi **Settings > Pages > Custom domain**, lalu atur DNS sesuai petunjuk GitHub.
Setelah aktif, ubah `og:image` di `index.html` menjadi `https://rawatpro.com/assets/og.png` supaya gambar muncul saat link dibagikan di WhatsApp.
