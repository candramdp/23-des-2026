# PAW 2 — 23 Desember 2026

Praktikum React Axios: hapus data fakultas dari halaman Home. Melanjutkan materi
list fakultas tanggal 22 Desember 2026.

## Fitur
- Register dan login terhubung ke API Express.
- Loader Home mengambil daftar fakultas dari GET /api/fakultas dan menampilkannya dalam tabel.
- Tombol Hapus meminta konfirmasi berdasarkan nama fakultas, kemudian mengirim DELETE /api/fakultas/:id dengan token JWT.
- Semua tombol Hapus dinonaktifkan saat permintaan berlangsung; baris terpilih menampilkan Menghapus....
- Pesan berhasil atau gagal ditampilkan di atas tabel. Setelah berhasil, useRevalidator() memuat ulang daftar.
- Respons 401 membersihkan sesi dan mengarahkan pengguna ke login.

## Cara menjalankan

1. Siapkan backend dari [repository Express dosen](https://github.com/celvine-df/paw-2-2026-2027-2). Salin .env.example backend menjadi .env, atur APP_PORT=3001, DATABASE_URL (MongoDB lokal), dan JWT_SECRET sesuai lingkungan lokal. Jalankan npm install dan npm run dev di backend.
2. Pada direktori frontend, jalankan:

   ```bash
   npm ci
   npm run dev
   ```

3. Buka URL Vite yang ditampilkan di terminal. Daftar atau masuk menggunakan akun latihan.
4. Untuk konfigurasi URL API berbeda, salin .env.example ke .env dan sesuaikan VITE_API_URL. Jangan memasukkan rahasia ke environment frontend.
5. Tambahkan data fakultas latihan lewat API atau gunakan data latihan yang telah tersedia, lalu buka /home.

## Uji fitur

Gunakan database lokal atau khusus latihan, bukan data nyata.
- Batalkan konfirmasi: tidak ada permintaan DELETE.
- Konfirmasi: data terhapus dan tabel otomatis diperbarui.
- ID yang tidak ada: tampil pesan gagal dari API.
- Token kedaluwarsa: sesi lokal dihapus dan kembali ke halaman login.

## Referensi
- [Materi dosen: Hapus Fakultas dari Home Screen dengan Axios](https://repo-perkuliahan.vercel.app/docs/mern/react-axios/react-delete-fakultas-api)
- [Starter React dosen](https://github.com/celvine-df/paw-react-2-2026-2027-2)

Project ini dikembangkan dari starter yang disediakan untuk praktikum.
