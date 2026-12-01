# UNAS Learning Hub

Website belajar dan simulasi ujian Semester 1.

## Versi 1.1 — modul dan bank soal
- 7 mata kuliah dengan 36 topik belajar.
- 180 soal pilihan ganda (5 soal per topik).
- Ringkasan, pokok pembahasan, dan contoh singkat per topik.
- Pemeriksaan jawaban dan nilai otomatis.
- Simulasi 25 menit dari bank soal mata kuliah.
- Progres materi tersimpan di localStorage browser.

## Menjalankan
Unduh repository sebagai ZIP, ekstrak, lalu buka `index.html` di browser. Gunakan Live Server bila browser membatasi perilaku file lokal.

## Status sumber materi
Setiap mata kuliah menampilkan catatan sumber. Materi Kalkulus merujuk pada presentasi/catatan kuliah yang tersedia. Sistem Digital mengacu pada file Fungsi Canonical untuk topik minterm, maxterm, SOP/POS dan desain rangkaian. Aljabar Linier mengacu pada buku Aljabar Linear yang tersedia. Topik mata kuliah lain saat ini merupakan modul pengantar umum dan belum diklaim sebagai isi lengkap bahan dosen.

Arsip ZIP perkuliahan telah terdeteksi di Library, tetapi belum tersedia jalur untuk mengekstrak file ZIP tersebut secara langsung ke lingkungan kerja. Karena itu, isi tiap dokumen dosen harus tetap diverifikasi sebelum modul diberi label sebagai materi resmi.

## AI Tutor
AI Tutor sengaja belum diaktifkan sesuai keputusan pengguna. File backend yang ada hanya kerangka integrasi dan tidak diperlukan untuk menjalankan modul belajar offline. API key tidak boleh ditaruh di frontend atau repository.

## Penyimpanan
Progres disimpan pada browser/perangkat yang digunakan. Menghapus data situs/browser dapat menghapus progres. Sinkronisasi akun lintas perangkat belum tersedia.

## Aplikasi Android
Repository memiliki konfigurasi Capacitor untuk membungkus website menjadi aplikasi Android. Ikon aplikasi memakai huruf U putih pada latar biru.

Untuk membuat APK:
1. Buka tab **Actions** di GitHub.
2. Pilih workflow **Build Android APK**.
3. Klik **Run workflow** dan jalankan pada branch `main`.
4. Setelah workflow selesai dengan status berhasil, buka hasil run tersebut.
5. Unduh artifact **unas-learning-hub-debug-apk**. Ekstrak ZIP, lalu pasang file `app-debug.apk` di HP Android.

APK debug ditujukan untuk pemasangan pribadi dan belum ditandatangani sebagai rilis Play Store. Progres belajar tetap tersimpan pada penyimpanan lokal aplikasi.

## Aplikasi iOS
Repository juga memiliki workflow **Build iOS Simulator App** yang berjalan pada macOS dan Xcode di GitHub Actions.

Untuk membuat build iOS Simulator:
1. Buka tab **Actions** di GitHub.
2. Pilih workflow **Build iOS Simulator App**.
3. Klik **Run workflow** pada branch `main`.
4. Tunggu sampai workflow berstatus berhasil.
5. Unduh artifact **unas-learning-hub-ios-simulator**.

**Catatan penting:** hasil workflow ini adalah aplikasi untuk iOS Simulator, bukan IPA yang siap dipasang di iPhone. Untuk menjalankan aplikasi di iPhone diperlukan penandatanganan (signing) melalui Xcode dan Apple ID. Apple ID gratis dapat digunakan untuk pengujian pribadi melalui Xcode di Mac dengan batasan tertentu; distribusi TestFlight/App Store memerlukan keanggotaan Apple Developer berbayar. Tanpa Mac, hasil simulator tidak dapat dipasang langsung ke iPhone.

AI Tutor tetap belum diaktifkan.
