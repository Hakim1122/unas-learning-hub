# UNAS Learning Hub

Website belajar dan persiapan ujian Semester 1.

## Fitur
- Dashboard dan tujuh mata kuliah.
- Daftar topik dan progres belajar yang tersimpan di browser.
- Latihan soal contoh dan pemeriksaan jawaban.
- Simulasi ujian dengan timer dan nilai otomatis.
- Halaman AI Tutor yang dapat dihubungkan ke OpenAI Responses API melalui backend Python.

## Menjalankan website statis
Buka `index.html` di browser atau gunakan Live Server. Fitur dashboard, progres, latihan, dan simulasi dapat berjalan tanpa backend.

## Menjalankan AI Tutor secara lokal
1. Instal Python 3.10 atau lebih baru.
2. Buka terminal pada folder repository.
3. Jalankan `pip install -r requirements.txt`.
4. Salin `.env.example` menjadi `.env`.
5. Isi `OPENAI_API_KEY` pada file `.env` dengan API key milikmu.
6. Jalankan `uvicorn server:app --reload`.
7. Buka http://127.0.0.1:8000.

**Penting:** API key OpenAI tidak sama dengan langganan ChatGPT dan penggunaan API dapat dikenakan biaya terpisah. Jangan pernah memasukkan API key ke `app.js`, HTML, atau repository GitHub. File `.env` sudah dikecualikan oleh `.gitignore`.

## Materi kuliah
Daftar topik saat ini merupakan kerangka awal. Isi dan soal yang benar-benar sesuai bahan dosen harus dimasukkan setelah dokumen dalam arsip Semester 1 diperiksa. Jangan menganggap contoh soal sebagai soal resmi UNAS.

## Rencana berikutnya
1. Verifikasi isi dokumen perkuliahan dan susun modul belajar.
2. Tambahkan bank soal per mata kuliah berdasarkan sumber.
3. Uji AI Tutor dan atur keamanan serta batas penggunaan.
4. Deploy frontend dan backend agar dapat diakses online.
