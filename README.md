# UNAS Learning Hub

Website belajar dan persiapan ujian Semester 1.

## Fitur versi awal
- Dashboard dan daftar tujuh mata kuliah.
- Daftar topik belajar dan penanda topik selesai.
- Latihan soal contoh dengan pemeriksaan jawaban.
- Simulasi ujian sederhana dengan timer dan nilai.
- Ringkasan progres yang disimpan di browser menggunakan `localStorage`.
- Tampilan responsif untuk desktop dan ponsel.

## Menjalankan
Buka `index.html` di browser, atau gunakan ekstensi Live Server.

## Catatan penting
Konten topik saat ini merupakan kerangka awal, bukan klaim bahwa seluruh materi dosen telah diperiksa. Soal yang tersedia adalah soal contoh awal. Materi dan bank soal harus dilengkapi dengan memeriksa arsip kuliah Semester 1 yang diberikan pengguna.

AI Tutor belum terhubung ke model AI. Integrasi berikutnya membutuhkan backend server dan API key yang disimpan sebagai environment secret. Jangan pernah memasukkan API key ke `app.js`, HTML, atau repository.

## Rencana pengembangan
1. Verifikasi dan susun materi dari file kuliah.
2. Tambahkan bank soal per mata kuliah berdasarkan sumber.
3. Tambahkan backend dan integrasi AI Tutor secara aman.
4. Tambahkan autentikasi dan penyimpanan progres lintas perangkat.
5. Deploy ke layanan hosting.
