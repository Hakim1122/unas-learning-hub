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

UNAS Learning Hub difokuskan untuk Android.

Cara memasang:
1. Unduh ZIP melalui tombol di bawah.
2. Ekstrak ZIP, lalu buka file `app-debug.apk`.
3. Jika diminta, izinkan pemasangan aplikasi dari sumber ini.
4. Selesaikan pemasangan dan buka UNAS Learning Hub.

Jika tautan rilis belum tersedia, buka tab **Actions**, pilih workflow **Build Android APK**, lalu jalankan **Run workflow**. Setelah proses berhasil, unduh ZIP dari bagian **Artifacts** pada hasil build.

APK ini ditujukan untuk pemasangan pribadi dan bukan rilis Play Store. Progres belajar tetap tersimpan secara lokal di perangkat.

## Unduhan

<table>
  <tr>
    <td align="center">
      <a href="https://github.com/Hakim1122/unas-learning-hub/releases/download/android-latest/unas-learning-hub-android.zip">
        <img src="https://img.shields.io/badge/UNAS%20Learning%20Hub-.ZIP-orange?style=for-the-badge&logo=android&logoColor=white" alt="UNAS Learning Hub ZIP — Download" />
      </a>
    </td>
  </tr>
</table>

*Klik tombol oranye, ekstrak ZIP, lalu pasang file `app-debug.apk` di perangkat Android.*

AI Tutor tetap belum diaktifkan.
