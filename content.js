// Modul belajar dan bank soal UNAS Learning Hub.
// Sumber dan batas verifikasi dicantumkan per mata kuliah.
window.UNAS_CONTENT = {
  "meta": {
    "version": "1.1",
    "notice": "Materi disusun sebagai modul belajar orisinal dari topik yang teridentifikasi. Untuk mata kuliah yang arsip dosennya belum berhasil diverifikasi, materi diberi label pengetahuan umum dan perlu dicocokkan lagi dengan file perkuliahan."
  },
  "courses": [
    {
      "id": "algoritma",
      "source": "Materi pengantar umum; file dosen belum terverifikasi",
      "topics": [
        {
          "title": "Konsep Dasar Algoritma",
          "summary": "Algoritma adalah urutan langkah yang logis, jelas, dan berhingga untuk menyelesaikan masalah. Algoritma tidak bergantung pada satu bahasa pemrograman tertentu.",
          "points": [
            "Input: data yang diterima, jika diperlukan.",
            "Proses: langkah pengolahan data.",
            "Output: hasil yang dihasilkan.",
            "Langkah harus jelas (tidak ambigu), efektif, dan berhenti."
          ],
          "example": "Masalah: menghitung rata-rata tiga nilai. Input: nilai A, B, C. Proses: jumlahkan ketiganya lalu bagi 3. Output: rata-rata.",
          "questions": [
            [
              "Urutan langkah logis dan berhingga untuk menyelesaikan masalah disebut ...",
              [
                "Program",
                "Algoritma",
                "Variabel",
                "Perangkat keras"
              ],
              1,
              "Algoritma adalah langkah penyelesaian masalah yang tersusun, jelas, dan berakhir."
            ],
            [
              "Bagian algoritma yang berisi data yang diterima disebut ...",
              [
                "Input",
                "Output",
                "Proses",
                "Loop"
              ],
              0,
              "Input adalah data masukan bagi algoritma."
            ],
            [
              "Sifat algoritma yang memastikan proses berhenti disebut ...",
              [
                "Ambigu",
                "Berhingga",
                "Acak",
                "Berulang tanpa batas"
              ],
              1,
              "Algoritma harus memiliki jumlah langkah terbatas."
            ],
            [
              "Hasil yang dikeluarkan setelah data diproses disebut ...",
              [
                "Input",
                "Variabel",
                "Output",
                "Operator"
              ],
              2,
              "Output adalah hasil dari pelaksanaan algoritma."
            ],
            [
              "Algoritma yang baik seharusnya ...",
              [
                "Memiliki langkah tidak jelas",
                "Tidak perlu menghasilkan keluaran",
                "Jelas dan efektif",
                "Selalu memakai bahasa C"
              ],
              2,
              "Algoritma harus jelas, efektif, dan tidak bergantung pada bahasa tertentu."
            ]
          ]
        },
        {
          "title": "Pseudocode dan Flowchart",
          "summary": "Pseudocode menuliskan logika program dengan kalimat terstruktur yang mudah dipahami. Flowchart menggambarkan alur algoritma memakai simbol standar.",
          "points": [
            "Terminator (oval): mulai atau selesai.",
            "Input/output (jajar genjang): membaca atau menampilkan data.",
            "Process (persegi panjang): perhitungan atau penugasan.",
            "Decision (belah ketupat): kondisi dengan cabang, misalnya Ya/Tidak.",
            "Flowline (panah): arah aliran langkah."
          ],
          "example": "Pseudocode rata-rata: MULAI → baca A, B, C → R = (A+B+C)/3 → tampilkan R → SELESAI.",
          "questions": [
            [
              "Simbol belah ketupat pada flowchart menunjukkan ...",
              [
                "Proses",
                "Keputusan",
                "Mulai/selesai",
                "Input/output"
              ],
              1,
              "Belah ketupat digunakan untuk pengujian kondisi atau percabangan."
            ],
            [
              "Simbol jajar genjang umumnya digunakan untuk ...",
              [
                "Input/output",
                "Perhitungan",
                "Keputusan",
                "Penghubung halaman"
              ],
              0,
              "Jajar genjang menandakan operasi masukan atau keluaran."
            ],
            [
              "Pseudocode berguna untuk ...",
              [
                "Menggambar perangkat keras",
                "Menuliskan logika dengan bahasa sederhana",
                "Mengganti sistem operasi",
                "Menyimpan file"
              ],
              1,
              "Pseudocode menjelaskan langkah algoritma tanpa terikat sintaks bahasa pemrograman."
            ],
            [
              "Simbol oval pada flowchart berarti ...",
              [
                "Proses",
                "Keputusan",
                "Terminator",
                "Dokumen"
              ],
              2,
              "Terminator menandai awal atau akhir alur."
            ],
            [
              "Panah pada flowchart menunjukkan ...",
              [
                "Arah aliran langkah",
                "Jenis variabel",
                "Nilai keluaran",
                "Nama program"
              ],
              0,
              "Flowline menghubungkan simbol dan menunjukkan urutan proses."
            ]
          ]
        },
        {
          "title": "Variabel, Tipe Data, dan Operator",
          "summary": "Variabel adalah nama untuk lokasi penyimpanan nilai. Tipe data menentukan bentuk nilai yang disimpan, sedangkan operator melakukan operasi pada nilai.",
          "points": [
            "Integer: bilangan bulat; real/float: bilangan pecahan.",
            "String: teks; character: satu karakter; Boolean: benar atau salah.",
            "Operator aritmetika: +, -, ×, ÷, modulo.",
            "Operator relasional membandingkan nilai; operator logika menggabungkan kondisi.",
            "Nama variabel sebaiknya deskriptif dan mengikuti aturan bahasa yang dipakai."
          ],
          "example": "Jika nilai1 = 80 dan nilai2 = 90, maka rataRata = (nilai1 + nilai2) / 2 menghasilkan 85.",
          "questions": [
            [
              "Tipe data untuk nilai benar atau salah adalah ...",
              [
                "String",
                "Boolean",
                "Integer",
                "Float"
              ],
              1,
              "Boolean menyimpan dua keadaan logika: true atau false."
            ],
            [
              "Tipe data yang sesuai untuk menyimpan bilangan bulat adalah ...",
              [
                "Integer",
                "String",
                "Boolean",
                "Character"
              ],
              0,
              "Integer digunakan untuk bilangan bulat."
            ],
            [
              "Operator untuk mendapatkan sisa hasil pembagian disebut ...",
              [
                "Tambah",
                "Modulo",
                "AND",
                "Assignment"
              ],
              1,
              "Modulo menghasilkan sisa pembagian."
            ],
            [
              "Ekspresi 7 > 4 menghasilkan nilai ...",
              [
                "7",
                "4",
                "True",
                "False"
              ],
              2,
              "Pernyataan 7 lebih besar dari 4 bernilai benar."
            ],
            [
              "Variabel berfungsi sebagai ...",
              [
                "Tempat menyimpan nilai",
                "Simbol flowchart",
                "Perangkat input",
                "Bahasa pemrograman"
              ],
              0,
              "Variabel memberi nama pada tempat penyimpanan data."
            ]
          ]
        },
        {
          "title": "Percabangan dan Perulangan",
          "summary": "Percabangan memilih tindakan berdasarkan kondisi. Perulangan menjalankan blok instruksi berkali-kali selama syarat tertentu terpenuhi.",
          "points": [
            "IF menjalankan blok jika kondisi benar.",
            "IF-ELSE menyediakan jalur alternatif.",
            "Nested IF atau switch/case menangani beberapa kemungkinan.",
            "FOR cocok ketika jumlah pengulangan diketahui.",
            "WHILE memeriksa kondisi sebelum menjalankan isi; DO-WHILE memeriksa setelah satu kali eksekusi."
          ],
          "example": "Jika nilai ≥ 60 tampilkan 'Lulus', selain itu tampilkan 'Tidak lulus'. Ini adalah percabangan IF-ELSE.",
          "questions": [
            [
              "Struktur untuk memilih tindakan berdasarkan kondisi adalah ...",
              [
                "Perulangan",
                "Percabangan",
                "Deklarasi",
                "Komentar"
              ],
              1,
              "Percabangan menentukan jalur eksekusi berdasarkan hasil kondisi."
            ],
            [
              "Perulangan FOR paling cocok ketika ...",
              [
                "Jumlah iterasi diketahui",
                "Program tidak memiliki kondisi",
                "Tidak ada instruksi",
                "Hanya satu input"
              ],
              0,
              "FOR biasanya digunakan saat jumlah pengulangan sudah ditentukan."
            ],
            [
              "WHILE memeriksa kondisi ...",
              [
                "Setelah seluruh program selesai",
                "Sebelum isi loop dijalankan",
                "Hanya pada iterasi terakhir",
                "Tidak pernah"
              ],
              1,
              "WHILE mengevaluasi kondisi sebelum menjalankan badan loop."
            ],
            [
              "Pada IF-ELSE, blok ELSE dijalankan ketika kondisi IF ...",
              [
                "Benar",
                "Salah",
                "Belum dibuat",
                "Selalu"
              ],
              1,
              "ELSE menangani kondisi ketika ekspresi IF bernilai salah."
            ],
            [
              "Perulangan tanpa kondisi berhenti yang tepat dapat menyebabkan ...",
              [
                "Loop tak berhingga",
                "Output selalu nol",
                "Variabel hilang",
                "Compiler terhapus"
              ],
              0,
              "Loop tak berhingga terjadi saat kondisi terus terpenuhi atau tidak berubah."
            ]
          ]
        },
        {
          "title": "Array, Fungsi, dan Pengujian Program",
          "summary": "Array menyimpan kumpulan elemen bertipe sama dengan satu nama. Fungsi memecah program menjadi bagian yang dapat dipakai ulang. Pengujian memastikan hasil program sesuai harapan.",
          "points": [
            "Indeks array sering dimulai dari 0, bergantung bahasa.",
            "Fungsi dapat menerima parameter dan mengembalikan nilai.",
            "Prosedur menjalankan tugas tanpa harus mengembalikan nilai.",
            "Debugging mencari dan memperbaiki kesalahan program.",
            "Uji batas dan uji beberapa variasi input untuk menemukan kesalahan."
          ],
          "example": "Array nilai = [80, 90, 70]. Rata-rata dihitung dengan menjumlahkan semua elemen lalu membagi jumlah elemen, yaitu 80.",
          "questions": [
            [
              "Array digunakan untuk ...",
              [
                "Menyimpan kumpulan elemen",
                "Menghentikan komputer",
                "Menggambar flowchart",
                "Menghapus variabel"
              ],
              0,
              "Array menyimpan beberapa elemen dalam satu struktur."
            ],
            [
              "Nilai yang dikirim ke fungsi saat dipanggil disebut ...",
              [
                "Parameter aktual/argumen",
                "Flowline",
                "Compiler",
                "Loop"
              ],
              0,
              "Argumen adalah nilai yang diberikan ketika fungsi dipanggil."
            ],
            [
              "Proses mencari dan memperbaiki kesalahan program disebut ...",
              [
                "Debugging",
                "Encoding",
                "Browsing",
                "Scheduling"
              ],
              0,
              "Debugging adalah proses menemukan dan memperbaiki bug."
            ],
            [
              "Jika array berisi 5 elemen dan indeks dimulai dari 0, indeks terakhir adalah ...",
              [
                "5",
                "4",
                "3",
                "6"
              ],
              1,
              "Lima elemen dengan indeks awal 0 memiliki indeks 0 sampai 4."
            ],
            [
              "Pengujian dengan nilai minimum dan maksimum disebut ...",
              [
                "Uji batas",
                "Uji warna",
                "Uji jaringan",
                "Uji suara"
              ],
              0,
              "Boundary testing memeriksa nilai di sekitar batas rentang input."
            ]
          ]
        }
      ]
    },
    {
      "id": "so",
      "source": "Nama file arsip teridentifikasi; isi dokumen belum diekstrak dan diverifikasi",
      "topics": [
        {
          "title": "Pengertian dan Peran Sistem Operasi",
          "summary": "Sistem operasi (Operating System/OS) adalah perangkat lunak sistem yang mengelola sumber daya komputer dan menyediakan layanan bagi aplikasi serta pengguna.",
          "points": [
            "Mengelola CPU, memori, penyimpanan, dan perangkat I/O.",
            "Menyediakan antarmuka pengguna dan layanan sistem.",
            "Mengatur proses, file, keamanan, dan hak akses.",
            "Contoh: Windows, Linux, macOS, Android."
          ],
          "example": "Ketika membuka browser, OS mengalokasikan memori, menjadwalkan proses browser, dan mengatur akses ke jaringan serta layar.",
          "questions": [
            [
              "Fungsi utama sistem operasi adalah ...",
              [
                "Mengelola sumber daya komputer",
                "Membuat listrik",
                "Mengganti prosesor",
                "Memproduksi monitor"
              ],
              0,
              "OS mengatur penggunaan CPU, memori, perangkat I/O, dan penyimpanan."
            ],
            [
              "Contoh sistem operasi adalah ...",
              [
                "Linux",
                "Microsoft Word",
                "Google Chrome",
                "Adobe Photoshop"
              ],
              0,
              "Linux merupakan sistem operasi; pilihan lain adalah aplikasi."
            ],
            [
              "Perangkat lunak yang meminta layanan OS disebut ...",
              [
                "Aplikasi",
                "BIOS saja",
                "Kabel",
                "Monitor"
              ],
              0,
              "Aplikasi menggunakan layanan yang disediakan sistem operasi."
            ],
            [
              "Pengelolaan perangkat seperti keyboard dan printer termasuk manajemen ...",
              [
                "I/O",
                "Warna",
                "Dokumen",
                "Grafik saja"
              ],
              0,
              "OS mengoordinasikan operasi input/output melalui driver dan subsistem I/O."
            ],
            [
              "Sistem operasi menjadi penghubung utama antara ...",
              [
                "Pengguna/aplikasi dan perangkat keras",
                "Dua monitor saja",
                "Dua kabel listrik",
                "Printer dan kertas"
              ],
              0,
              "OS menyediakan abstraksi dan layanan antara software dan hardware."
            ]
          ]
        },
        {
          "title": "Struktur Sistem Komputer dan Kernel",
          "summary": "Sistem komputer terdiri dari perangkat keras, sistem operasi, program aplikasi, dan pengguna. Kernel adalah bagian inti OS yang berjalan dengan hak istimewa untuk mengelola sumber daya.",
          "points": [
            "CPU mengeksekusi instruksi.",
            "Memori utama menyimpan data/instruksi yang sedang digunakan.",
            "Perangkat I/O menjadi jalur komunikasi dengan lingkungan.",
            "Kernel mengatur proses, memori, perangkat, dan system call.",
            "Mode user membatasi hak aplikasi; mode kernel memiliki hak istimewa lebih tinggi."
          ],
          "example": "Aplikasi meminta membaca file melalui system call. Kernel memeriksa hak akses dan berinteraksi dengan sistem berkas serta perangkat penyimpanan.",
          "questions": [
            [
              "Bagian inti dari sistem operasi disebut ...",
              [
                "Kernel",
                "Spreadsheet",
                "Browser",
                "Cache browser"
              ],
              0,
              "Kernel adalah komponen inti OS."
            ],
            [
              "CPU bertugas untuk ...",
              [
                "Mengeksekusi instruksi",
                "Mencetak dokumen",
                "Menyimpan permanen semua file",
                "Mengatur kursi"
              ],
              0,
              "CPU menjalankan instruksi program."
            ],
            [
              "System call merupakan ...",
              [
                "Antarmuka permintaan layanan dari program ke OS",
                "Jenis monitor",
                "Kabel jaringan",
                "Bahasa markup"
              ],
              0,
              "System call memberi jalan bagi program untuk meminta layanan kernel."
            ],
            [
              "Mode kernel memiliki ... dibanding mode user",
              [
                "Hak akses lebih tinggi",
                "Hak akses lebih rendah",
                "Tidak dapat menjalankan instruksi",
                "Tidak berhubungan dengan OS"
              ],
              0,
              "Mode kernel memungkinkan operasi istimewa yang dibatasi dari aplikasi biasa."
            ],
            [
              "Memori utama yang umum dipakai saat program berjalan adalah ...",
              [
                "RAM",
                "DVD kosong",
                "Kertas",
                "Speaker"
              ],
              0,
              "RAM menyimpan data dan instruksi yang sedang aktif digunakan."
            ]
          ]
        },
        {
          "title": "Proses, Thread, dan Keadaan Proses",
          "summary": "Proses adalah program yang sedang dieksekusi beserta konteks dan sumber dayanya. Thread adalah unit eksekusi di dalam proses; beberapa thread dapat berbagi ruang alamat proses.",
          "points": [
            "Program adalah berkas pasif; proses adalah program yang berjalan.",
            "PCB menyimpan informasi proses seperti state, register, dan informasi penjadwalan.",
            "Keadaan umum: new, ready, running, waiting/blocked, terminated.",
            "Context switch mengganti CPU dari satu proses/thread ke yang lain.",
            "Thread dalam satu proses biasanya berbagi kode dan data, tetapi memiliki stack dan register masing-masing."
          ],
          "example": "Saat browser membuka beberapa tab, proses atau thread dapat digunakan untuk memisahkan pekerjaan agar antarmuka tetap responsif.",
          "questions": [
            [
              "Program yang sedang dieksekusi disebut ...",
              [
                "Proses",
                "Folder",
                "Dokumen",
                "Algoritma saja"
              ],
              0,
              "Proses adalah instance program yang sedang berjalan."
            ],
            [
              "Informasi penting tentang suatu proses disimpan pada ...",
              [
                "PCB",
                "HTML",
                "JPEG",
                "DNS"
              ],
              0,
              "Process Control Block menyimpan konteks dan informasi manajemen proses."
            ],
            [
              "Proses yang menunggu jatah CPU berada pada keadaan ...",
              [
                "Ready",
                "Terminated",
                "New saja",
                "Running"
              ],
              0,
              "Ready berarti proses siap berjalan dan menunggu CPU."
            ],
            [
              "Pergantian eksekusi CPU dari satu proses ke proses lain disebut ...",
              [
                "Context switch",
                "Formatting",
                "Boot sector",
                "Parsing"
              ],
              0,
              "Context switch menyimpan konteks lama dan memulihkan konteks proses berikutnya."
            ],
            [
              "Thread dalam proses yang sama umumnya berbagi ...",
              [
                "Ruang alamat proses",
                "Stack pribadi yang sama persis",
                "Program counter yang sama",
                "Semua register"
              ],
              0,
              "Thread berbagi sumber daya proses, tetapi masing-masing memiliki stack dan register."
            ]
          ]
        },
        {
          "title": "Penjadwalan Proses",
          "summary": "Penjadwalan CPU menentukan proses siap mana yang memperoleh CPU. Tujuannya dapat mencakup pemanfaatan CPU, throughput, waktu tunggu, turnaround, dan respons.",
          "points": [
            "FCFS: proses dilayani berdasarkan urutan kedatangan.",
            "SJF: memilih proses dengan burst time terpendek; dapat bersifat preemptive atau non-preemptive.",
            "Round Robin: setiap proses memperoleh jatah waktu (time quantum).",
            "Priority Scheduling: memilih berdasarkan prioritas.",
            "Starvation dapat terjadi ketika proses berprioritas rendah terus tertunda; aging dapat membantu."
          ],
          "example": "Round Robin dengan quantum 2 ms memberi proses A dua milidetik, lalu proses siap berikutnya, kemudian kembali ke A bila masih tersisa.",
          "questions": [
            [
              "FCFS merupakan singkatan dari ...",
              [
                "First Come First Served",
                "Fast CPU File System",
                "First Code First Save",
                "File Control First State"
              ],
              0,
              "FCFS melayani proses sesuai urutan kedatangan."
            ],
            [
              "Algoritma yang memakai time quantum adalah ...",
              [
                "Round Robin",
                "FCFS",
                "SJF non-preemptive",
                "FIFO file"
              ],
              0,
              "Round Robin membagi waktu CPU menjadi kuantum."
            ],
            [
              "SJF memilih proses dengan ...",
              [
                "Burst time terpendek",
                "Nama terpanjang",
                "Prioritas terendah",
                "Ukuran file terbesar"
              ],
              0,
              "Shortest Job First memilih pekerjaan dengan perkiraan CPU burst paling pendek."
            ],
            [
              "Waktu dari kedatangan proses hingga selesai disebut ...",
              [
                "Turnaround time",
                "Quantum",
                "Context ID",
                "Latency printer"
              ],
              0,
              "Turnaround time mencakup waktu tunggu dan waktu eksekusi sampai selesai."
            ],
            [
              "Teknik untuk mengurangi starvation pada priority scheduling adalah ...",
              [
                "Aging",
                "Menghapus proses",
                "Menurunkan semua quantum ke nol",
                "Mematikan CPU"
              ],
              0,
              "Aging menaikkan prioritas proses yang terlalu lama menunggu."
            ]
          ]
        },
        {
          "title": "Sinkronisasi dan Deadlock",
          "summary": "Sinkronisasi mengoordinasikan proses/thread yang berbagi data. Tanpa pengaturan, race condition dapat menyebabkan hasil bergantung pada urutan eksekusi.",
          "points": [
            "Critical section adalah bagian kode yang mengakses sumber daya bersama.",
            "Mutex memberi hak masuk eksklusif; semaphore mengatur akses melalui counter.",
            "Race condition muncul ketika hasil bergantung pada interleaving eksekusi.",
            "Deadlock memerlukan empat kondisi: mutual exclusion, hold and wait, no preemption, circular wait.",
            "Pencegahan, penghindaran, deteksi, dan pemulihan adalah pendekatan penanganan deadlock."
          ],
          "example": "Dua thread menambah counter bersama. Jika operasi baca-tambah-tulis tidak dilindungi lock, salah satu pembaruan dapat hilang.",
          "questions": [
            [
              "Bagian program yang mengakses sumber daya bersama disebut ...",
              [
                "Critical section",
                "Boot loader",
                "Compiler",
                "File extension"
              ],
              0,
              "Critical section adalah bagian yang perlu dilindungi dari akses bersamaan yang tidak aman."
            ],
            [
              "Race condition terjadi ketika ...",
              [
                "Hasil bergantung pada urutan eksekusi bersamaan",
                "Komputer tidak memiliki monitor",
                "File berukuran kecil",
                "Semua proses selesai"
              ],
              0,
              "Race condition disebabkan interleaving akses terhadap data bersama."
            ],
            [
              "Mutex digunakan untuk ...",
              [
                "Mengunci akses eksklusif",
                "Meningkatkan resolusi layar",
                "Menghapus RAM",
                "Mengganti file system"
              ],
              0,
              "Mutex memastikan hanya satu thread memasuki critical section pada satu waktu."
            ],
            [
              "Salah satu syarat deadlock adalah ...",
              [
                "Circular wait",
                "Koneksi internet cepat",
                "Memori selalu kosong",
                "CPU memiliki banyak core"
              ],
              0,
              "Circular wait adalah salah satu dari empat kondisi perlu deadlock."
            ],
            [
              "Semaphore umumnya menggunakan ...",
              [
                "Operasi wait dan signal",
                "Operasi print dan scan",
                "Operasi copy dan paste saja",
                "Operasi boot dan shutdown"
              ],
              0,
              "Semaphore mengoordinasikan akses melalui operasi wait dan signal."
            ]
          ]
        }
      ]
    },
    {
      "id": "statistika",
      "source": "Pengetahuan umum statistika; file bahan dosen belum terverifikasi",
      "topics": [
        {
          "title": "Pengantar Statistika dan Jenis Data",
          "summary": "Statistika mencakup pengumpulan, pengolahan, penyajian, analisis, dan penafsiran data. Statistik deskriptif merangkum data; inferensial menarik kesimpulan tentang populasi berdasarkan sampel.",
          "points": [
            "Populasi: seluruh objek yang menjadi sasaran kajian.",
            "Sampel: sebagian anggota populasi yang diteliti.",
            "Data kualitatif berbentuk kategori; kuantitatif berbentuk angka.",
            "Data diskrit dapat dihitung; data kontinu dapat mengambil nilai pada suatu interval.",
            "Parameter menggambarkan populasi; statistik sampel menggambarkan sampel."
          ],
          "example": "Dari 1.000 mahasiswa, dipilih 100 mahasiswa secara acak untuk survei. Populasi = 1.000 mahasiswa; sampel = 100 mahasiswa.",
          "questions": [
            [
              "Seluruh objek yang menjadi sasaran penelitian disebut ...",
              [
                "Sampel",
                "Populasi",
                "Modus",
                "Variabel bebas"
              ],
              1,
              "Populasi adalah keseluruhan objek atau individu sasaran penelitian."
            ],
            [
              "Sebagian anggota populasi yang diteliti disebut ...",
              [
                "Sampel",
                "Parameter",
                "Sensus",
                "Distribusi"
              ],
              0,
              "Sampel merupakan bagian dari populasi."
            ],
            [
              "Jenis data seperti warna mata termasuk ...",
              [
                "Kualitatif",
                "Kuantitatif kontinu",
                "Rasio",
                "Interval numerik"
              ],
              0,
              "Warna mata berupa kategori, bukan besaran angka."
            ],
            [
              "Jumlah anak dalam keluarga merupakan data ...",
              [
                "Diskrit",
                "Kontinu",
                "Nominal kontinu",
                "Teks bebas"
              ],
              0,
              "Jumlah anak dihitung dalam bilangan bulat."
            ],
            [
              "Statistika inferensial digunakan untuk ...",
              [
                "Menarik kesimpulan tentang populasi dari sampel",
                "Hanya menggambar diagram",
                "Menghapus data",
                "Mengurutkan nama"
              ],
              0,
              "Inferensial menggunakan informasi sampel untuk membuat kesimpulan tentang populasi."
            ]
          ]
        },
        {
          "title": "Penyajian Data dan Distribusi Frekuensi",
          "summary": "Data dapat diringkas dalam tabel dan grafik agar pola lebih mudah terlihat. Distribusi frekuensi menunjukkan banyaknya data pada setiap nilai atau kelas.",
          "points": [
            "Tabel frekuensi memuat nilai/kelas dan jumlah kemunculan.",
            "Diagram batang cocok untuk kategori atau data diskrit.",
            "Histogram digunakan untuk data kuantitatif berkelompok; batang saling berdempetan.",
            "Frekuensi relatif = frekuensi kelas dibagi jumlah data.",
            "Frekuensi kumulatif menjumlahkan frekuensi sampai kelas tertentu."
          ],
          "example": "Jika 8 dari 40 mahasiswa memilih kelas A, frekuensi relatif kelas A = 8/40 = 0,20 = 20%.",
          "questions": [
            [
              "Histogram paling umum digunakan untuk ...",
              [
                "Data kuantitatif berkelompok",
                "Foto profil",
                "Kalimat naratif",
                "Daftar alamat"
              ],
              0,
              "Histogram menampilkan distribusi frekuensi data numerik berkelompok."
            ],
            [
              "Frekuensi relatif diperoleh dengan ...",
              [
                "Frekuensi dibagi total data",
                "Total data dibagi frekuensi",
                "Frekuensi dikali kelas",
                "Mengurangi median"
              ],
              0,
              "Frekuensi relatif adalah proporsi suatu kelas dari seluruh pengamatan."
            ],
            [
              "Grafik batang cocok untuk menampilkan ...",
              [
                "Perbandingan kategori",
                "Persamaan diferensial",
                "Matriks invers",
                "Kode program"
              ],
              0,
              "Diagram batang membandingkan nilai antar kategori."
            ],
            [
              "Frekuensi kumulatif adalah ...",
              [
                "Akumulasi frekuensi hingga kelas tertentu",
                "Frekuensi yang selalu nol",
                "Rata-rata data",
                "Nilai tengah"
              ],
              0,
              "Frekuensi kumulatif merupakan penjumlahan frekuensi bertahap."
            ],
            [
              "Jika frekuensi suatu kelas 12 dari 60 data, frekuensi relatifnya ...",
              [
                "0,2",
                "0,5",
                "2",
                "5"
              ],
              0,
              "12/60 = 0,2 atau 20%."
            ]
          ]
        },
        {
          "title": "Mean, Median, Modus, dan Ukuran Penyebaran",
          "summary": "Ukuran pemusatan mewakili pusat data. Ukuran penyebaran menunjukkan seberapa jauh data bervariasi.",
          "points": [
            "Mean = jumlah seluruh nilai dibagi banyak data.",
            "Median = nilai tengah setelah data diurutkan.",
            "Modus = nilai dengan frekuensi tertinggi.",
            "Range = nilai maksimum dikurangi minimum.",
            "Varians mengukur rata-rata kuadrat penyimpangan; simpangan baku adalah akar varians."
          ],
          "example": "Data 2, 3, 3, 7, 10 memiliki mean 5, median 3, modus 3, dan range 8.",
          "questions": [
            [
              "Nilai yang paling sering muncul disebut ...",
              [
                "Mean",
                "Median",
                "Modus",
                "Varians"
              ],
              2,
              "Modus adalah nilai dengan frekuensi terbesar."
            ],
            [
              "Median ditentukan setelah data ...",
              [
                "Diurutkan",
                "Dikalikan dua",
                "Dihapus",
                "Dikuadratkan"
              ],
              0,
              "Median adalah nilai tengah dari data yang telah diurutkan."
            ],
            [
              "Rata-rata aritmetika disebut ...",
              [
                "Mean",
                "Modus",
                "Range",
                "Kuartil"
              ],
              0,
              "Mean dihitung dengan jumlah nilai dibagi banyaknya data."
            ],
            [
              "Range dari data 4, 6, 9, 12 adalah ...",
              [
                "6",
                "8",
                "9",
                "12"
              ],
              1,
              "Range = 12 − 4 = 8."
            ],
            [
              "Simpangan baku merupakan ...",
              [
                "Akar kuadrat varians",
                "Kuadrat median",
                "Jumlah data",
                "Nilai modus"
              ],
              0,
              "Simpangan baku didefinisikan sebagai akar kuadrat varians."
            ]
          ]
        },
        {
          "title": "Peluang dan Variabel Acak",
          "summary": "Peluang mengukur kemungkinan suatu kejadian. Variabel acak memetakan hasil percobaan acak menjadi nilai numerik.",
          "points": [
            "Untuk ruang sampel berpeluang sama, P(A)=n(A)/n(S).",
            "0 ≤ P(A) ≤ 1; P(S)=1; P(kosong)=0.",
            "Komplemen: P(Aᶜ)=1−P(A).",
            "Kejadian saling lepas: P(A∪B)=P(A)+P(B).",
            "Kejadian independen: P(A∩B)=P(A)P(B)."
          ],
          "example": "Pada dadu seimbang, peluang muncul angka genap = 3/6 = 1/2.",
          "questions": [
            [
              "Nilai peluang suatu kejadian berada pada rentang ...",
              [
                "0 sampai 1",
                "−1 sampai 1",
                "1 sampai 10",
                "Bebas"
              ],
              0,
              "Peluang tidak kurang dari 0 dan tidak lebih dari 1."
            ],
            [
              "Peluang muncul angka genap pada dadu seimbang adalah ...",
              [
                "1/6",
                "1/3",
                "1/2",
                "2/3"
              ],
              2,
              "Angka genap 2, 4, 6: ada 3 dari 6 kemungkinan."
            ],
            [
              "Jika P(A)=0,3 maka P(A komplemen)=...",
              [
                "0,3",
                "0,7",
                "1,3",
                "3"
              ],
              1,
              "P(Aᶜ)=1−P(A)=0,7."
            ],
            [
              "Dua kejadian independen memenuhi ...",
              [
                "P(A∩B)=P(A)P(B)",
                "P(A)=P(B) selalu",
                "P(A∩B)=0 selalu",
                "P(A)+P(B)=1 selalu"
              ],
              0,
              "Untuk kejadian independen, peluang irisan adalah hasil kali peluang."
            ],
            [
              "Variabel acak adalah fungsi yang memetakan ...",
              [
                "Hasil percobaan ke bilangan",
                "Warna ke huruf saja",
                "File ke folder",
                "CPU ke RAM"
              ],
              0,
              "Variabel acak memberikan nilai numerik pada hasil percobaan acak."
            ]
          ]
        },
        {
          "title": "Distribusi Binomial dan Normal",
          "summary": "Distribusi binomial memodelkan jumlah keberhasilan dalam n percobaan Bernoulli independen dengan peluang keberhasilan tetap p. Distribusi normal berbentuk lonceng dan simetris.",
          "points": [
            "Binomial: X~Bin(n,p), P(X=k)=C(n,k)pᵏ(1−p)ⁿ⁻ᵏ.",
            "Rata-rata binomial = np; varians = np(1−p).",
            "Normal memiliki parameter mean μ dan simpangan baku σ.",
            "Standardisasi: z=(x−μ)/σ.",
            "Luas di bawah kurva normal totalnya 1."
          ],
          "example": "Jika X~Bin(5,0,2), peluang tepat 1 sukses adalah C(5,1)(0,2)(0,8)^4 = 0,4096.",
          "questions": [
            [
              "Distribusi binomial digunakan untuk menghitung ...",
              [
                "Jumlah keberhasilan dari percobaan Bernoulli",
                "Panjang matriks",
                "Kecepatan CPU",
                "Limit fungsi"
              ],
              0,
              "Binomial memodelkan jumlah sukses dari sejumlah percobaan independen."
            ],
            [
              "Rata-rata distribusi binomial adalah ...",
              [
                "np",
                "n+p",
                "p/n",
                "n−p"
              ],
              0,
              "Ekspektasi distribusi binomial adalah np."
            ],
            [
              "Kurva normal berbentuk ...",
              [
                "Lonceng dan simetris",
                "Segitiga",
                "Garis lurus",
                "Tangga"
              ],
              0,
              "Distribusi normal berbentuk lonceng dan simetris terhadap mean."
            ],
            [
              "Rumus skor baku z adalah ...",
              [
                "(x−μ)/σ",
                "(x+μ)σ",
                "μ/(x−σ)",
                "xμσ"
              ],
              0,
              "Skor z menyatakan jarak nilai dari mean dalam satuan simpangan baku."
            ],
            [
              "Total luas di bawah kurva distribusi normal adalah ...",
              [
                "0",
                "0,5",
                "1",
                "100"
              ],
              2,
              "Total probabilitas pada seluruh rentang nilai adalah 1."
            ]
          ]
        }
      ]
    },
    {
      "id": "kalkulus",
      "source": "Presentasi Kalkulus I yang dibuat dari catatan kuliah; topik limit, aturan rantai, implisit/invers, eksponen/logaritma, garis singgung/normal, ekstremum",
      "topics": [
        {
          "title": "Limit Fungsi",
          "summary": "Limit menjelaskan nilai yang didekati fungsi ketika variabel mendekati suatu titik atau tak hingga. Untuk limit rasional saat x menuju tak hingga, bandingkan pangkat tertinggi.",
          "points": [
            "Substitusi langsung dapat digunakan jika fungsi kontinu di titik tersebut.",
            "Jika bentuk tak tentu muncul, sederhanakan atau faktorkan.",
            "Untuk rasio polinom saat x→∞, bagi dengan pangkat tertinggi.",
            "Limit kiri dan kanan harus sama agar limit dua sisi ada.",
            "Limit tak hingga dapat dianalisis dengan membandingkan derajat pembilang dan penyebut."
          ],
          "example": "lim x→∞ (2x⁴−4x³+5x−9)/x⁴ = lim (2−4/x+5/x³−9/x⁴)=2.",
          "questions": [
            [
              "Nilai lim x→∞ (3x²+1)/x² adalah ...",
              [
                "0",
                "1",
                "3",
                "Tak hingga"
              ],
              2,
              "Bagi setiap suku dengan x²; suku 1/x² menuju 0, tersisa 3."
            ],
            [
              "Limit dua sisi ada jika limit kiri dan kanan ...",
              [
                "Berbeda",
                "Sama",
                "Keduanya nol saja",
                "Tidak terdefinisi"
              ],
              1,
              "Kedua limit satu sisi harus sama."
            ],
            [
              "Pada lim x→∞ (5x³+2)/(2x³−1), nilai limit adalah ...",
              [
                "0",
                "2/5",
                "5/2",
                "Tak hingga"
              ],
              2,
              "Untuk derajat sama, limit adalah rasio koefisien pangkat tertinggi, 5/2."
            ],
            [
              "Jika substitusi langsung menghasilkan 0/0, bentuk itu disebut ...",
              [
                "Bentuk tak tentu",
                "Hasil akhir nol",
                "Tak hingga pasti",
                "Bilangan prima"
              ],
              0,
              "0/0 adalah bentuk tak tentu dan perlu disederhanakan."
            ],
            [
              "lim x→∞ 1/x adalah ...",
              [
                "1",
                "0",
                "Tak hingga",
                "−1"
              ],
              1,
              "Penyebut tumbuh tanpa batas sehingga pecahan menuju nol."
            ]
          ]
        },
        {
          "title": "Turunan dan Aturan Rantai",
          "summary": "Turunan menyatakan laju perubahan sesaat dan gradien garis singgung. Aturan rantai digunakan untuk fungsi komposisi.",
          "points": [
            "Aturan pangkat: d(xⁿ)/dx = n xⁿ⁻¹.",
            "Konstanta memiliki turunan 0; turunan penjumlahan dihitung per suku.",
            "Aturan hasil kali: (uv)'=u'v+uv'.",
            "Aturan hasil bagi: (u/v)'=(u'v−uv')/v².",
            "Aturan rantai: d[u(x)ⁿ]/dx=n·u(x)ⁿ⁻¹·u'(x)."
          ],
          "example": "y=3(2x−5)⁴. Ambil u=2x−5, u'=2. Maka y'=3·4(2x−5)³·2=24(2x−5)³.",
          "questions": [
            [
              "Turunan f(x)=x⁵ adalah ...",
              [
                "x⁴",
                "5x⁴",
                "5x",
                "x⁶"
              ],
              1,
              "Aturan pangkat memberi 5x⁴."
            ],
            [
              "Turunan konstanta 12 adalah ...",
              [
                "12",
                "1",
                "0",
                "x"
              ],
              2,
              "Turunan konstanta adalah nol."
            ],
            [
              "Turunan y=(3x+1)² adalah ...",
              [
                "2(3x+1)",
                "6(3x+1)",
                "3x+1",
                "6x+2"
              ],
              1,
              "Aturan rantai: 2(3x+1) dikali turunan bagian dalam 3."
            ],
            [
              "Aturan hasil kali untuk u·v adalah ...",
              [
                "u'v+uv'",
                "u'v'",
                "u/v",
                "u'−v'"
              ],
              0,
              "Turunan hasil kali adalah u'v+uv'."
            ],
            [
              "Turunan f(x)=4x³−2x adalah ...",
              [
                "12x²−2",
                "4x²−2",
                "12x−2",
                "x²−2"
              ],
              0,
              "Turunkan setiap suku: 12x²−2."
            ]
          ]
        },
        {
          "title": "Turunan Implisit dan Fungsi Invers",
          "summary": "Turunan implisit dipakai ketika x dan y berada dalam satu persamaan dan y tidak dinyatakan langsung sebagai fungsi x. Turunan fungsi invers, jika invers terdiferensialkan, merupakan kebalikan turunan fungsi pada titik terkait.",
          "points": [
            "Turunkan kedua ruas terhadap x.",
            "Jika menurunkan suku yang mengandung y, gunakan aturan rantai dan kalikan y'.",
            "Kelompokkan semua suku yang mengandung y', lalu isolasi y'.",
            "Untuk f invers: (f⁻¹)'(a)=1/f'(f⁻¹(a)), jika syarat terpenuhi.",
            "Jangan lupa bahwa y dianggap bergantung pada x."
          ],
          "example": "Dari x²+y²=25: 2x+2y·y'=0, sehingga y' = −x/y (untuk y≠0).",
          "questions": [
            [
              "Turunan y terhadap x pada metode implisit ditulis ...",
              [
                "y",
                "y'",
                "x'",
                "dy"
              ],
              1,
              "Notasi y' menyatakan dy/dx."
            ],
            [
              "Turunan d(y³)/dx adalah ...",
              [
                "3y²",
                "3y²y'",
                "y²y'",
                "3y"
              ],
              1,
              "Karena y fungsi x, gunakan aturan rantai: 3y²·y'."
            ],
            [
              "Dari x²+y²=25, turunan implisitnya memenuhi ...",
              [
                "2x+2yy'=0",
                "2x+2y=0",
                "x+y'=25",
                "2x+y'=0"
              ],
              0,
              "Turunkan kedua suku: 2x + 2y y' = 0."
            ],
            [
              "Jika f'(x) tidak nol, rumus turunan invers melibatkan ...",
              [
                "Kebalikan f' pada titik pasangan",
                "Kuadrat f'",
                "Jumlah f dan f'",
                "Selalu nol"
              ],
              0,
              "Turunan invers adalah 1/f'(f⁻¹(a)) pada titik yang sesuai."
            ],
            [
              "Saat menurunkan y terhadap x secara implisit, y diperlakukan sebagai ...",
              [
                "Konstanta",
                "Fungsi dari x",
                "Variabel bebas tak terkait",
                "Bilangan bulat"
              ],
              1,
              "y bergantung pada x, sehingga turunan y memunculkan y'."
            ]
          ]
        },
        {
          "title": "Turunan Eksponen dan Logaritma",
          "summary": "Fungsi eksponen dan logaritma diturunkan dengan aturan khusus serta aturan rantai bila pangkat atau argumennya merupakan fungsi x.",
          "points": [
            "d(eᵘ)/dx=eᵘ·u'.",
            "d(aᵘ)/dx=aᵘ ln(a)·u' untuk a>0 dan a≠1.",
            "d(ln u)/dx=u'/u.",
            "d(logₐu)/dx=u'/(u ln a).",
            "Pastikan domain logaritma memenuhi argumen positif."
          ],
          "example": "y=2^(x²+3x+2). Ambil u=x²+3x+2, u'=2x+3. Maka y'=2^u ln(2)(2x+3).",
          "questions": [
            [
              "Turunan eˣ adalah ...",
              [
                "xeˣ",
                "eˣ",
                "1/eˣ",
                "ln x"
              ],
              1,
              "Fungsi eˣ merupakan turunannya sendiri."
            ],
            [
              "Turunan ln(x) untuk x>0 adalah ...",
              [
                "x",
                "1/x",
                "ln x",
                "eˣ"
              ],
              1,
              "Turunan ln x adalah 1/x."
            ],
            [
              "Turunan aᵘ terhadap x adalah ...",
              [
                "aᵘ ln(a)u'",
                "aᵘ",
                "u/a",
                "ln(u)"
              ],
              0,
              "Gunakan aturan rantai pada fungsi eksponen."
            ],
            [
              "Domain ln(x−2) mensyaratkan ...",
              [
                "x<2",
                "x>2",
                "x=2",
                "Semua x"
              ],
              1,
              "Argumen logaritma harus positif: x−2>0."
            ],
            [
              "Turunan ln(3x+1) adalah ...",
              [
                "1/(3x+1)",
                "3/(3x+1)",
                "3 ln(3x)",
                "3x+1"
              ],
              1,
              "Turunan ln u adalah u'/u, dengan u'=3."
            ]
          ]
        },
        {
          "title": "Garis Singgung, Garis Normal, Maksimum dan Minimum",
          "summary": "Turunan pertama memberi gradien garis singgung. Titik stasioner terjadi saat f'(x)=0 atau turunan tidak ada. Uji tanda turunan membantu menentukan maksimum/minimum lokal.",
          "points": [
            "Gradien garis singgung di x=a adalah f'(a).",
            "Persamaan garis: y−y₁=m(x−x₁).",
            "Gradien garis normal adalah −1/m jika m tidak nol.",
            "Titik stasioner dicari dari f'(x)=0.",
            "Jika f' berubah positif ke negatif, fungsi mencapai maksimum lokal; negatif ke positif menunjukkan minimum lokal."
          ],
          "example": "f(x)=8x−x². f'=8−2x=0 memberi x=4. f(4)=16; karena f' berubah positif ke negatif, titik (4,16) maksimum lokal.",
          "questions": [
            [
              "Gradien garis singgung kurva y=f(x) di x=a adalah ...",
              [
                "f(a)",
                "f'(a)",
                "a²",
                "1/f(a)"
              ],
              1,
              "Turunan pada titik memberi gradien garis singgung."
            ],
            [
              "Persamaan garis melalui (x₁,y₁) dengan gradien m adalah ...",
              [
                "y−y₁=m(x−x₁)",
                "y=mx²",
                "x+y=m",
                "y₁−x₁=m"
              ],
              0,
              "Gunakan bentuk titik-gradien."
            ],
            [
              "Titik stasioner biasanya dicari dengan ...",
              [
                "f'(x)=0",
                "f(x)=0 saja",
                "f''(x)=1",
                "x=0 selalu"
              ],
              0,
              "Titik stasioner berada pada titik kritis dengan turunan pertama nol."
            ],
            [
              "Jika f' berubah dari positif menjadi negatif, titik stasioner merupakan ...",
              [
                "Minimum lokal",
                "Maksimum lokal",
                "Titik belok pasti",
                "Asimtot"
              ],
              1,
              "Fungsi naik lalu turun, sehingga terjadi maksimum lokal."
            ],
            [
              "Jika gradien singgung m=2, gradien normal adalah ...",
              [
                "2",
                "−2",
                "1/2",
                "−1/2"
              ],
              3,
              "Gradien normal adalah negatif kebalikan: −1/2."
            ]
          ]
        }
      ]
    },
    {
      "id": "ptki",
      "source": "Pengetahuan umum TIK; file bahan dosen belum terverifikasi",
      "topics": [
        {
          "title": "Konsep Teknologi Informasi dan Komunikasi",
          "summary": "TIK mencakup teknologi untuk memperoleh, mengolah, menyimpan, mengirim, dan menyajikan informasi. Data adalah fakta mentah; informasi adalah data yang telah diolah sehingga bermakna.",
          "points": [
            "Input mengumpulkan data; processing mengolah; output menyajikan hasil.",
            "Storage menyimpan data untuk digunakan kembali.",
            "Teknologi komunikasi mengirim informasi antar lokasi/perangkat.",
            "Literasi digital mencakup kemampuan menggunakan teknologi secara kritis, aman, dan bertanggung jawab."
          ],
          "example": "Data transaksi penjualan diolah menjadi laporan omzet harian. Catatan transaksi adalah data; laporan omzet merupakan informasi.",
          "questions": [
            [
              "TIK merupakan teknologi untuk ...",
              [
                "Mengolah dan menyampaikan informasi",
                "Membuat bahan bakar",
                "Mengganti semua manusia",
                "Menghilangkan data"
              ],
              0,
              "TIK mendukung pengumpulan, pengolahan, penyimpanan, dan komunikasi informasi."
            ],
            [
              "Fakta mentah yang belum diolah disebut ...",
              [
                "Informasi",
                "Data",
                "Pengetahuan",
                "Laporan"
              ],
              1,
              "Data merupakan fakta atau simbol mentah."
            ],
            [
              "Data yang telah diolah sehingga bermakna disebut ...",
              [
                "Informasi",
                "Perangkat keras",
                "Kode sumber",
                "Sinyal acak"
              ],
              0,
              "Informasi adalah data yang diolah dan diberi konteks."
            ],
            [
              "Kegiatan menyimpan file termasuk proses ...",
              [
                "Storage",
                "Output saja",
                "Routing",
                "Rendering"
              ],
              0,
              "Storage berkaitan dengan penyimpanan data."
            ],
            [
              "Literasi digital yang baik mencakup ...",
              [
                "Penggunaan teknologi secara kritis dan bertanggung jawab",
                "Menyebar semua informasi tanpa cek",
                "Memakai password sama",
                "Mengabaikan privasi"
              ],
              0,
              "Literasi digital mencakup evaluasi informasi, etika, keamanan, dan tanggung jawab."
            ]
          ]
        },
        {
          "title": "Sistem Komputer: Hardware, Software, Brainware",
          "summary": "Sistem komputer bekerja melalui kerja sama perangkat keras, perangkat lunak, dan manusia/pengguna. Ketiganya saling bergantung untuk menghasilkan keluaran.",
          "points": [
            "Hardware: CPU, RAM, media penyimpanan, keyboard, monitor.",
            "Software sistem mengelola perangkat; software aplikasi membantu tugas pengguna.",
            "Brainware mencakup pengguna, operator, administrator, dan pengembang.",
            "CPU terdiri dari unit kendali, ALU, dan register.",
            "RAM bersifat volatil; penyimpanan seperti SSD/HDD menyimpan data tanpa daya."
          ],
          "example": "Saat mengetik dokumen, keyboard menjadi input, aplikasi pengolah kata memproses, CPU/RAM menjalankan program, dan monitor menampilkan output.",
          "questions": [
            [
              "Komponen fisik komputer disebut ...",
              [
                "Hardware",
                "Software",
                "Brainware",
                "Firmware saja"
              ],
              0,
              "Hardware adalah bagian fisik yang dapat disentuh."
            ],
            [
              "Contoh perangkat lunak aplikasi adalah ...",
              [
                "Pengolah kata",
                "RAM",
                "CPU",
                "Keyboard"
              ],
              0,
              "Pengolah kata adalah software aplikasi."
            ],
            [
              "ALU pada CPU bertugas melakukan ...",
              [
                "Operasi aritmetika dan logika",
                "Mencetak kertas",
                "Menyimpan file permanen",
                "Menghubungkan Wi-Fi"
              ],
              0,
              "ALU melakukan operasi aritmetika dan logika."
            ],
            [
              "RAM pada umumnya bersifat ...",
              [
                "Volatil",
                "Permanen tanpa daya",
                "Kertas",
                "Optik"
              ],
              0,
              "Isi RAM hilang ketika daya terputus."
            ],
            [
              "Pengguna dan administrator termasuk ...",
              [
                "Brainware",
                "Hardware",
                "Output",
                "Bus"
              ],
              0,
              "Brainware adalah manusia yang menggunakan atau mengelola sistem komputer."
            ]
          ]
        },
        {
          "title": "Komunikasi Data dan Jaringan Komputer",
          "summary": "Komunikasi data adalah pertukaran data antarperangkat melalui media dengan aturan/protokol. Jaringan menghubungkan perangkat agar dapat bertukar data dan berbagi sumber daya.",
          "points": [
            "Komponen: pengirim, penerima, pesan, media transmisi, dan protokol.",
            "Media dapat berupa kabel atau nirkabel.",
            "LAN mencakup area terbatas; WAN mencakup area geografis luas.",
            "Switch menghubungkan perangkat dalam LAN; router meneruskan paket antarjaringan.",
            "Bandwidth menunjukkan kapasitas transmisi; latency adalah waktu tunda."
          ],
          "example": "Laptop mengirim permintaan ke server melalui Wi-Fi. Access point menghubungkan laptop ke jaringan lokal, router meneruskan paket menuju jaringan tujuan.",
          "questions": [
            [
              "Aturan komunikasi data disebut ...",
              [
                "Protokol",
                "Monitor",
                "Folder",
                "Resolusi"
              ],
              0,
              "Protokol mengatur format dan tata cara pertukaran data."
            ],
            [
              "Jaringan dalam area lokal seperti satu gedung disebut ...",
              [
                "LAN",
                "WAN",
                "MAN global",
                "Internet backbone"
              ],
              0,
              "LAN adalah Local Area Network."
            ],
            [
              "Perangkat yang meneruskan paket antarjaringan adalah ...",
              [
                "Router",
                "Keyboard",
                "Scanner",
                "Speaker"
              ],
              0,
              "Router memilih jalur dan meneruskan paket antarjaringan."
            ],
            [
              "Waktu tunda dalam komunikasi jaringan disebut ...",
              [
                "Latency",
                "Pixel",
                "Cache",
                "Bitrate warna"
              ],
              0,
              "Latency adalah keterlambatan antara pengiriman dan penerimaan."
            ],
            [
              "Media transmisi nirkabel menggunakan ...",
              [
                "Gelombang elektromagnetik",
                "Kertas",
                "Tinta",
                "Poros mekanik"
              ],
              0,
              "Wi-Fi dan radio menggunakan gelombang elektromagnetik."
            ]
          ]
        },
        {
          "title": "Internet, Web, dan Layanan Digital",
          "summary": "Internet adalah jaringan global dari jaringan-jaringan yang saling terhubung. Web adalah salah satu layanan di atas internet yang mengakses sumber daya menggunakan protokol seperti HTTP/HTTPS.",
          "points": [
            "IP address mengidentifikasi antarmuka/perangkat pada jaringan.",
            "DNS menerjemahkan nama domain menjadi alamat IP.",
            "HTTP/HTTPS digunakan untuk pertukaran sumber daya web; HTTPS menambahkan perlindungan TLS.",
            "Browser adalah aplikasi untuk mengakses web; search engine membantu menemukan informasi.",
            "Email, cloud storage, streaming, dan konferensi video adalah layanan internet."
          ],
          "example": "Saat membuka domain situs, browser meminta DNS mencari alamat IP, lalu membuat koneksi dan meminta halaman melalui HTTPS.",
          "questions": [
            [
              "DNS berfungsi untuk ...",
              [
                "Menerjemahkan nama domain ke alamat IP",
                "Menyimpan foto di layar",
                "Mengisi daya laptop",
                "Mengatur kecerahan"
              ],
              0,
              "DNS membantu menemukan alamat IP dari nama domain."
            ],
            [
              "HTTPS menambahkan perlindungan melalui ...",
              [
                "TLS",
                "FTP",
                "RAM",
                "HDMI"
              ],
              0,
              "HTTPS menggunakan TLS untuk melindungi komunikasi."
            ],
            [
              "Web merupakan ...",
              [
                "Salah satu layanan di internet",
                "Nama lain CPU",
                "Jenis RAM",
                "Kabel fiber"
              ],
              0,
              "World Wide Web adalah layanan yang berjalan di atas internet."
            ],
            [
              "Aplikasi untuk membuka halaman web disebut ...",
              [
                "Browser",
                "Compiler",
                "Driver printer",
                "BIOS"
              ],
              0,
              "Browser mengambil dan menampilkan halaman web."
            ],
            [
              "Alamat numerik untuk identifikasi jaringan disebut ...",
              [
                "IP address",
                "Nama file",
                "MAC display",
                "URL gambar saja"
              ],
              0,
              "IP address digunakan untuk mengidentifikasi antarmuka pada jaringan IP."
            ]
          ]
        },
        {
          "title": "Keamanan, Privasi, dan Etika Digital",
          "summary": "Keamanan digital melindungi perangkat, akun, dan data dari akses atau perubahan yang tidak sah. Etika digital mengatur perilaku bertanggung jawab saat berkomunikasi dan berbagi informasi.",
          "points": [
            "Gunakan kata sandi unik dan autentikasi multifaktor.",
            "Waspadai phishing yang menyamar sebagai pihak tepercaya.",
            "Perbarui sistem dan aplikasi untuk menutup celah keamanan.",
            "Batasi data pribadi yang dibagikan; atur izin aplikasi.",
            "Hormati hak cipta, privasi, dan hindari penyebaran hoaks."
          ],
          "example": "Email yang meminta login melalui tautan mencurigakan dapat berupa phishing. Periksa domain pengirim dan buka situs resmi secara manual.",
          "questions": [
            [
              "Upaya menipu pengguna agar memberikan kredensial disebut ...",
              [
                "Phishing",
                "Formatting",
                "Caching",
                "Routing"
              ],
              0,
              "Phishing menggunakan penyamaran untuk mencuri informasi sensitif."
            ],
            [
              "Autentikasi multifaktor meningkatkan keamanan dengan ...",
              [
                "Lebih dari satu bukti identitas",
                "Satu password yang dibagikan",
                "Menghapus antivirus",
                "Mematikan pembaruan"
              ],
              0,
              "MFA menambahkan faktor verifikasi selain kata sandi."
            ],
            [
              "Praktik kata sandi yang baik adalah ...",
              [
                "Unik untuk tiap akun",
                "Sama untuk semua akun",
                "Dibagikan ke teman",
                "Ditulis di bio publik"
              ],
              0,
              "Kata sandi unik membatasi dampak jika satu akun bocor."
            ],
            [
              "Menyebarkan informasi yang belum diverifikasi berisiko ...",
              [
                "Menyebarkan hoaks",
                "Meningkatkan privasi",
                "Mempercepat jaringan",
                "Mengenkripsi data"
              ],
              0,
              "Informasi yang tidak diverifikasi dapat menjadi hoaks atau misinformasi."
            ],
            [
              "Menghormati karya digital orang lain berarti memperhatikan ...",
              [
                "Hak cipta dan atribusi",
                "Jumlah likes saja",
                "Ukuran monitor",
                "Kecepatan CPU"
              ],
              0,
              "Etika digital mencakup penghormatan terhadap hak cipta dan lisensi."
            ]
          ]
        }
      ]
    },
    {
      "id": "digital",
      "source": "Bab4 Fungsi Canonical.pdf; cakupan sumber yang teridentifikasi meliputi komplemen, duality, lateral/term, maxterm/minterm, SOP/POS, dan desain rangkaian kombinasi. Materi bilangan/gerbang dasar ditambahkan sebagai pengantar umum.",
      "topics": [
        {
          "title": "Sistem Bilangan dan Konversi",
          "summary": "Sistem digital merepresentasikan informasi dengan nilai diskrit, umumnya bit 0 dan 1. Sistem bilangan umum: biner, oktal, desimal, dan heksadesimal.",
          "points": [
            "Biner berbasis 2; digit 0–1.",
            "Oktal berbasis 8; digit 0–7.",
            "Desimal berbasis 10; digit 0–9.",
            "Heksadesimal berbasis 16; digit 0–9 dan A–F.",
            "Konversi ke desimal memakai jumlah digit dikali pangkat basis."
          ],
          "example": "Biner 1011₂ = 1×8 + 0×4 + 1×2 + 1×1 = 11₁₀.",
          "questions": [
            [
              "Sistem bilangan biner menggunakan basis ...",
              [
                "2",
                "8",
                "10",
                "16"
              ],
              0,
              "Biner menggunakan dua digit: 0 dan 1."
            ],
            [
              "Nilai desimal dari 101₂ adalah ...",
              [
                "3",
                "4",
                "5",
                "6"
              ],
              2,
              "101₂ = 1×4 + 0×2 + 1 = 5."
            ],
            [
              "Digit terbesar pada sistem oktal adalah ...",
              [
                "7",
                "8",
                "9",
                "F"
              ],
              0,
              "Digit oktal adalah 0 sampai 7."
            ],
            [
              "Bilangan heksadesimal A bernilai desimal ...",
              [
                "9",
                "10",
                "11",
                "12"
              ],
              1,
              "A pada heksadesimal mewakili 10."
            ],
            [
              "1 byte setara dengan ...",
              [
                "4 bit",
                "8 bit",
                "16 bit",
                "32 bit"
              ],
              1,
              "Satu byte umumnya terdiri dari delapan bit."
            ]
          ]
        },
        {
          "title": "Gerbang Logika dan Tabel Kebenaran",
          "summary": "Gerbang logika melakukan operasi Boolean pada input biner dan menghasilkan output biner. Tabel kebenaran mencantumkan output untuk semua kombinasi input.",
          "points": [
            "AND bernilai 1 hanya jika semua input 1.",
            "OR bernilai 1 jika setidaknya satu input 1.",
            "NOT membalik nilai input.",
            "XOR bernilai 1 jika input berbeda.",
            "NAND dan NOR adalah komplemen dari AND dan OR."
          ],
          "example": "Untuk A=1 dan B=0: AND=0, OR=1, XOR=1, NAND=1.",
          "questions": [
            [
              "Gerbang AND menghasilkan 1 jika ...",
              [
                "Semua input 1",
                "Semua input 0",
                "Minimal satu input 0",
                "Input berbeda"
              ],
              0,
              "AND bernilai benar hanya ketika semua input benar."
            ],
            [
              "Gerbang OR menghasilkan 0 jika ...",
              [
                "Semua input 0",
                "Semua input 1",
                "Input berbeda",
                "Salah satu input 1"
              ],
              0,
              "OR hanya bernilai 0 ketika semua input 0."
            ],
            [
              "Fungsi gerbang NOT adalah ...",
              [
                "Membalik input",
                "Menjumlahkan input",
                "Mengalikan angka desimal",
                "Menyimpan bit"
              ],
              0,
              "NOT menghasilkan komplemen dari input."
            ],
            [
              "XOR bernilai 1 ketika dua input ...",
              [
                "Berbeda",
                "Sama-sama 0",
                "Sama-sama 1",
                "Selalu sama"
              ],
              0,
              "XOR menghasilkan 1 jika input berbeda."
            ],
            [
              "NAND merupakan komplemen dari ...",
              [
                "AND",
                "OR",
                "XOR",
                "NOT"
              ],
              0,
              "NAND = NOT(AND)."
            ]
          ]
        },
        {
          "title": "Aljabar Boolean dan Hukum Dasar",
          "summary": "Aljabar Boolean memanipulasi variabel yang hanya bernilai 0 atau 1. Operasi dasar adalah AND, OR, dan NOT. Hukum Boolean digunakan menyederhanakan fungsi logika.",
          "points": [
            "Identitas: A+0=A dan A·1=A.",
            "Dominasi: A+1=1 dan A·0=0.",
            "Idempoten: A+A=A dan A·A=A.",
            "Komplemen: A+A'=1 dan A·A'=0.",
            "De Morgan: (A·B)'=A'+B'; (A+B)'=A'·B'."
          ],
          "example": "A + A·B = A (hukum absorpsi). Jika A=1 hasil selalu 1; jika A=0 seluruh ekspresi 0.",
          "questions": [
            [
              "Dalam aljabar Boolean, A + 0 sama dengan ...",
              [
                "A",
                "0",
                "1",
                "A'"
              ],
              0,
              "Hukum identitas OR: A+0=A."
            ],
            [
              "A · A' bernilai ...",
              [
                "0",
                "1",
                "A",
                "A'"
              ],
              0,
              "Variabel AND dengan komplemennya selalu 0."
            ],
            [
              "Menurut De Morgan, (A·B)' sama dengan ...",
              [
                "A'+B'",
                "A'·B'",
                "A+B",
                "A·B"
              ],
              0,
              "Komplemen hasil AND menjadi OR dari komplemen masing-masing."
            ],
            [
              "A + A sama dengan ...",
              [
                "A",
                "0",
                "1",
                "A'"
              ],
              0,
              "Hukum idempoten menyatakan A+A=A."
            ],
            [
              "A + A·B disederhanakan menjadi ...",
              [
                "A",
                "B",
                "A+B",
                "A·B"
              ],
              0,
              "Gunakan hukum absorpsi: A + AB = A."
            ]
          ]
        },
        {
          "title": "Minterm, Maxterm, SOP, dan POS",
          "summary": "Fungsi canonical dapat ditulis sebagai penjumlahan minterm (SOP) atau perkalian maxterm (POS). Minterm bernilai 1 pada tepat satu kombinasi input; maxterm bernilai 0 pada tepat satu kombinasi.",
          "points": [
            "Minterm menggunakan setiap variabel sekali dalam bentuk normal atau komplemen.",
            "Maxterm juga memuat setiap variabel sekali, dengan aturan bentuk jumlah.",
            "SOP (Sum of Products) adalah OR dari suku-suku AND.",
            "POS (Product of Sums) adalah AND dari suku-suku OR.",
            "Σ menunjukkan indeks minterm untuk baris output 1; Π menunjukkan indeks maxterm untuk baris output 0."
          ],
          "example": "Untuk tiga variabel, fungsi dengan output 1 pada indeks 0,1,5,7 dapat ditulis F(A,B,C)=Σm(0,1,5,7). Bentuk SOP dikembangkan dari minterm pada baris tersebut.",
          "questions": [
            [
              "SOP merupakan singkatan dari ...",
              [
                "Sum of Products",
                "System of Process",
                "Set of Powers",
                "Sum of Parameters"
              ],
              0,
              "SOP adalah penjumlahan/OR dari suku-suku hasil kali/AND."
            ],
            [
              "POS merupakan singkatan dari ...",
              [
                "Product of Sums",
                "Power of System",
                "Process of Signal",
                "Product of Sequence"
              ],
              0,
              "POS adalah perkalian/AND dari suku-suku jumlah/OR."
            ],
            [
              "Minterm bernilai 1 pada ...",
              [
                "Tepat satu kombinasi input",
                "Semua kombinasi",
                "Tidak ada kombinasi",
                "Dua kombinasi selalu"
              ],
              0,
              "Minterm merepresentasikan satu baris tertentu pada tabel kebenaran."
            ],
            [
              "Notasi Σm biasanya menunjukkan ...",
              [
                "Indeks minterm dengan output 1",
                "Indeks maxterm output 0",
                "Jumlah variabel saja",
                "Jumlah gerbang"
              ],
              0,
              "Σm menyatakan penjumlahan minterm."
            ],
            [
              "Maxterm berhubungan dengan baris tabel kebenaran yang outputnya ...",
              [
                "0",
                "1",
                "Tidak diketahui",
                "Bergantian"
              ],
              0,
              "Maxterm bernilai 0 pada satu kombinasi input tertentu."
            ]
          ]
        },
        {
          "title": "Desain Rangkaian Logika Kombinasional",
          "summary": "Rangkaian kombinasi menghasilkan output yang ditentukan oleh kombinasi input saat ini, tanpa menyimpan keadaan sebelumnya. Desain dapat dimulai dari spesifikasi, tabel kebenaran, persamaan Boolean, lalu diagram gerbang.",
          "points": [
            "Tentukan variabel input dan output.",
            "Buat tabel kebenaran untuk seluruh kombinasi input.",
            "Tulis minterm pada baris output 1 untuk memperoleh SOP.",
            "Sederhanakan persamaan dengan hukum Boolean atau peta Karnaugh.",
            "Gambarkan implementasi gerbang dan verifikasi kembali tabelnya."
          ],
          "example": "Untuk dua input A,B dengan output 1 hanya saat A=B=1, fungsi F=A·B dan rangkaiannya menggunakan satu gerbang AND.",
          "questions": [
            [
              "Rangkaian kombinasional bergantung pada ...",
              [
                "Kombinasi input saat ini",
                "Riwayat input sebelumnya saja",
                "Waktu kalender",
                "Ukuran monitor"
              ],
              0,
              "Rangkaian kombinasi tidak memiliki memori keadaan internal."
            ],
            [
              "Langkah awal yang penting dalam desain logika adalah ...",
              [
                "Menentukan input dan output",
                "Memilih warna PCB",
                "Menghapus tabel",
                "Mencetak laporan"
              ],
              0,
              "Spesifikasi input dan output diperlukan sebelum membuat tabel kebenaran."
            ],
            [
              "Jika output 1 pada satu baris tabel, baris tersebut dapat membentuk ...",
              [
                "Minterm",
                "Maxterm saja",
                "Clock",
                "Register"
              ],
              0,
              "Setiap baris output 1 berkorespondensi dengan minterm."
            ],
            [
              "Peta Karnaugh digunakan untuk ...",
              [
                "Menyederhanakan fungsi Boolean",
                "Mengukur tegangan baterai",
                "Mengurutkan file",
                "Menghitung rata-rata"
              ],
              0,
              "K-map membantu mengelompokkan sel untuk menyederhanakan ekspresi."
            ],
            [
              "Contoh rangkaian kombinasional adalah ...",
              [
                "Adder",
                "Counter sinkron",
                "Register",
                "Memori"
              ],
              0,
              "Adder menghasilkan keluaran dari kombinasi input saat ini."
            ]
          ]
        }
      ]
    },
    {
      "id": "aljabar",
      "source": "Buku Aljabar Linear 2016 yang tersedia; cakupan bab matriks, determinan, rank, invers, vektor/ruang vektor, dan SPL. Tugas matriks pengguna juga menjadi latihan tambahan.",
      "topics": [
        {
          "title": "Matriks dan Operasi Matriks",
          "summary": "Matriks adalah susunan elemen dalam baris dan kolom. Ordo m×n menyatakan m baris dan n kolom. Operasi matriks mengikuti aturan ukuran dan posisi elemen.",
          "points": [
            "Penjumlahan/pengurangan memerlukan ordo yang sama.",
            "Perkalian skalar mengalikan setiap elemen dengan konstanta.",
            "Perkalian AB dapat dilakukan jika kolom A = baris B.",
            "Umumnya AB tidak sama dengan BA.",
            "Transpose menukar baris menjadi kolom."
          ],
          "example": "A=[[1,2],[3,4]], B=[[2,0],[1,5]]. A+B=[[3,2],[4,9]].",
          "questions": [
            [
              "Ordo matriks 3×2 berarti ...",
              [
                "3 baris dan 2 kolom",
                "2 baris dan 3 kolom",
                "3 diagonal",
                "6 baris"
              ],
              0,
              "Ordo m×n menyatakan m baris dan n kolom."
            ],
            [
              "Penjumlahan dua matriks mensyaratkan ...",
              [
                "Ordo sama",
                "Determinan sama",
                "Jumlah elemen prima",
                "Semua elemen positif"
              ],
              0,
              "Penjumlahan dilakukan pada elemen seletak, sehingga ordo harus sama."
            ],
            [
              "Jika A berordo 2×3 dan B 3×4, ordo AB adalah ...",
              [
                "2×4",
                "3×3",
                "4×2",
                "2×3"
              ],
              0,
              "Dimensi dalam 3 cocok; hasil memiliki dimensi luar 2×4."
            ],
            [
              "Transpose matriks dilakukan dengan ...",
              [
                "Menukar baris dan kolom",
                "Mengalikan diagonal",
                "Menghapus baris",
                "Menambah konstanta"
              ],
              0,
              "Transpose menukar posisi baris dan kolom."
            ],
            [
              "Secara umum perkalian matriks bersifat ...",
              [
                "Tidak komutatif",
                "Selalu komutatif",
                "Selalu nol",
                "Selalu identitas"
              ],
              0,
              "Pada umumnya AB tidak sama dengan BA."
            ]
          ]
        },
        {
          "title": "Determinan Matriks",
          "summary": "Determinan adalah nilai skalar yang terkait dengan matriks persegi. Determinan dapat membantu memeriksa keterbalikan matriks dan sifat sistem persamaan linear.",
          "points": [
            "Determinan hanya didefinisikan untuk matriks persegi.",
            "Untuk [[a,b],[c,d]], det(A)=ad−bc.",
            "Untuk matriks 3×3 dapat digunakan aturan Sarrus atau ekspansi kofaktor.",
            "Jika det(A)=0, matriks singular dan tidak memiliki invers.",
            "Menukar dua baris mengubah tanda determinan; menambah kelipatan baris lain tidak mengubahnya."
          ],
          "example": "A=[[2,1],[3,4]]. det(A)=2×4−1×3=5.",
          "questions": [
            [
              "Determinan hanya didefinisikan untuk matriks ...",
              [
                "Persegi",
                "Baris saja",
                "Kolom saja",
                "Semua matriks"
              ],
              0,
              "Determinan didefinisikan pada matriks bujur sangkar."
            ],
            [
              "Determinan [[2,1],[3,4]] adalah ...",
              [
                "5",
                "8",
                "11",
                "14"
              ],
              0,
              "det=2×4−1×3=8−3=5."
            ],
            [
              "Jika det(A)=0, matriks A disebut ...",
              [
                "Singular",
                "Identitas",
                "Diagonal pasti",
                "Ortogonal pasti"
              ],
              0,
              "Determinan nol berarti matriks tidak memiliki invers."
            ],
            [
              "Metode Sarrus berlaku untuk matriks ...",
              [
                "3×3",
                "2×4",
                "4×2",
                "1×5"
              ],
              0,
              "Aturan Sarrus adalah cara cepat menghitung determinan matriks 3×3."
            ],
            [
              "Menukar dua baris matriks menyebabkan determinan ...",
              [
                "Berubah tanda",
                "Tetap selalu",
                "Menjadi satu",
                "Menjadi nol selalu"
              ],
              0,
              "Pertukaran dua baris mengalikan determinan dengan −1."
            ]
          ]
        },
        {
          "title": "Rank dan Operasi Baris Elementer",
          "summary": "Rank matriks adalah jumlah maksimum baris atau kolom yang bebas linear. Rank dapat ditentukan dengan mereduksi matriks menggunakan operasi baris elementer.",
          "points": [
            "Tiga OBE: menukar dua baris; mengalikan baris dengan skalar tak nol; menambah kelipatan baris ke baris lain.",
            "Bentuk eselon membantu mengidentifikasi pivot.",
            "Rank sama dengan jumlah pivot atau baris tak nol pada bentuk eselon.",
            "Baris nol tidak menambah rank.",
            "Rank tidak melebihi jumlah baris maupun jumlah kolom."
          ],
          "example": "Jika reduksi matriks menghasilkan dua baris tak nol dan satu baris nol, rank matriks tersebut adalah 2.",
          "questions": [
            [
              "Rank matriks menyatakan ...",
              [
                "Jumlah maksimum baris/kolom bebas linear",
                "Jumlah seluruh elemen",
                "Jumlah diagonal",
                "Jumlah kolom nol saja"
              ],
              0,
              "Rank mengukur dimensi ruang baris atau ruang kolom."
            ],
            [
              "Operasi menukar dua baris termasuk ...",
              [
                "OBE",
                "Perkalian skalar matriks",
                "Transposisi",
                "Ekspansi kofaktor"
              ],
              0,
              "Pertukaran baris merupakan salah satu operasi baris elementer."
            ],
            [
              "Jika bentuk eselon memiliki 3 pivot, rank matriks adalah ...",
              [
                "1",
                "2",
                "3",
                "6"
              ],
              2,
              "Rank sama dengan jumlah pivot pada bentuk eselon."
            ],
            [
              "Mengalikan satu baris dengan skalar ... diperbolehkan dalam OBE",
              [
                "Tak nol",
                "Harus nol",
                "Harus negatif",
                "Harus pecahan"
              ],
              0,
              "Skalar pada operasi pengalian baris tidak boleh nol."
            ],
            [
              "Rank matriks 2×5 paling besar adalah ...",
              [
                "2",
                "5",
                "7",
                "10"
              ],
              0,
              "Rank tidak melebihi minimum jumlah baris dan kolom, yaitu 2."
            ]
          ]
        },
        {
          "title": "Invers Matriks",
          "summary": "Invers matriks A adalah matriks A⁻¹ yang memenuhi AA⁻¹=A⁻¹A=I. Invers hanya ada untuk matriks persegi dengan determinan tidak nol.",
          "points": [
            "Syarat matriks persegi dan det(A)≠0.",
            "Untuk A=[[a,b],[c,d]], A⁻¹=(1/(ad−bc))[[d,−b],[−c,a]].",
            "Invers dapat dicari dengan rumus adjoin atau OBE pada [A|I].",
            "(AB)⁻¹=B⁻¹A⁻¹, jika invers ada.",
            "Invers matriks identitas adalah dirinya sendiri."
          ],
          "example": "A=[[2,1],[1,1]], det=1. Maka A⁻¹=[[1,−1],[−1,2]].",
          "questions": [
            [
              "Syarat matriks persegi memiliki invers adalah ...",
              [
                "Determinan tidak nol",
                "Semua elemen nol",
                "Semua elemen sama",
                "Rank nol"
              ],
              0,
              "Matriks persegi invertibel jika determinannya tidak nol."
            ],
            [
              "Jika A memiliki invers, maka AA⁻¹ sama dengan ...",
              [
                "I",
                "A",
                "0",
                "A²"
              ],
              0,
              "Definisi invers menyatakan hasil kali dengan invers adalah matriks identitas."
            ],
            [
              "Invers dari matriks identitas I adalah ...",
              [
                "I",
                "0",
                "−I",
                "2I"
              ],
              0,
              "Matriks identitas merupakan invers dirinya sendiri."
            ],
            [
              "Jika (AB) memiliki invers, rumus inversnya adalah ...",
              [
                "B⁻¹A⁻¹",
                "A⁻¹B⁻¹",
                "AB",
                "BA"
              ],
              0,
              "Urutan faktor dibalik: (AB)⁻¹=B⁻¹A⁻¹."
            ],
            [
              "Matriks dengan determinan nol ...",
              [
                "Tidak memiliki invers",
                "Selalu identitas",
                "Selalu diagonal",
                "Pasti berordo 1"
              ],
              0,
              "Determinan nol menandakan matriks singular."
            ]
          ]
        },
        {
          "title": "Sistem Persamaan Linear",
          "summary": "Sistem persamaan linear (SPL) terdiri dari beberapa persamaan linear dengan variabel yang sama. Penyelesaian dapat dicari melalui eliminasi, substitusi, atau operasi baris elementer.",
          "points": [
            "SPL dapat memiliki satu solusi, tidak memiliki solusi, atau tak hingga solusi.",
            "Matriks augmented menggabungkan matriks koefisien dan kolom konstanta.",
            "Eliminasi Gauss menghasilkan bentuk eselon baris lalu substitusi balik.",
            "Gauss-Jordan melanjutkan reduksi hingga bentuk eselon baris tereduksi.",
            "SPL homogen memiliki ruas kanan nol dan selalu memiliki solusi trivial."
          ],
          "example": "x+y=5 dan x−y=1. Jumlahkan persamaan: 2x=6, sehingga x=3 dan y=2.",
          "questions": [
            [
              "SPL homogen memiliki ...",
              [
                "Ruas kanan nol",
                "Semua koefisien satu",
                "Tidak punya variabel",
                "Hanya satu persamaan"
              ],
              0,
              "SPL homogen berbentuk Ax=0."
            ],
            [
              "Metode eliminasi Gauss mengubah matriks menjadi ...",
              [
                "Bentuk eselon baris",
                "Matriks nol selalu",
                "Matriks identitas selalu",
                "Matriks diagonal pasti"
              ],
              0,
              "Eliminasi Gauss menghasilkan bentuk eselon baris."
            ],
            [
              "SPL dapat memiliki ...",
              [
                "Satu, tidak ada, atau tak hingga solusi",
                "Selalu satu solusi",
                "Selalu dua solusi",
                "Tidak pernah solusi"
              ],
              0,
              "Tiga kemungkinan tersebut berlaku pada sistem linear."
            ],
            [
              "Penyelesaian x+y=5 dan x−y=1 adalah ...",
              [
                "x=3,y=2",
                "x=2,y=3",
                "x=5,y=1",
                "x=1,y=5"
              ],
              0,
              "Menjumlahkan kedua persamaan menghasilkan 2x=6, lalu y=2."
            ],
            [
              "SPL homogen selalu memiliki solusi ...",
              [
                "Trivial",
                "Tidak ada",
                "Hanya negatif",
                "Kompleks saja"
              ],
              0,
              "Solusi trivial x=0 selalu memenuhi Ax=0."
            ]
          ]
        },
        {
          "title": "Vektor dan Ruang Vektor",
          "summary": "Vektor memiliki besar dan arah, serta dapat direpresentasikan sebagai daftar komponen. Ruang vektor membahas operasi penjumlahan dan perkalian skalar yang memenuhi aksioma tertentu.",
          "points": [
            "Penjumlahan vektor dilakukan per komponen.",
            "Norm vektor v=(a,b) adalah √(a²+b²).",
            "Dot product u·v=Σuᵢvᵢ.",
            "Himpunan vektor bebas linear jika kombinasi linear yang menghasilkan nol hanya solusi koefisien nol.",
            "Basis adalah himpunan bebas linear yang merentang ruang; jumlah vektor pada basis adalah dimensi."
          ],
          "example": "u=(1,2), v=(3,4). u·v=1×3+2×4=11; ||u||=√(1²+2²)=√5.",
          "questions": [
            [
              "Vektor memiliki ...",
              [
                "Besar dan arah",
                "Warna dan ukuran",
                "Hanya massa",
                "Hanya suhu"
              ],
              0,
              "Vektor adalah besaran yang memiliki magnitudo dan arah."
            ],
            [
              "Norm vektor (3,4) adalah ...",
              [
                "5",
                "7",
                "12",
                "25"
              ],
              0,
              "Norm = √(3²+4²)=√25=5."
            ],
            [
              "Dot product (1,2)·(3,4) adalah ...",
              [
                "7",
                "10",
                "11",
                "14"
              ],
              2,
              "Hasilnya 1×3+2×4=11."
            ],
            [
              "Himpunan vektor bebas linear jika ...",
              [
                "Hanya solusi trivial menghasilkan kombinasi nol",
                "Semua vektor sama",
                "Semua vektor nol",
                "Jumlah vektor selalu satu"
              ],
              0,
              "Kebebasan linear berarti koefisien pada kombinasi nol hanya semuanya nol."
            ],
            [
              "Basis ruang vektor harus ...",
              [
                "Bebas linear dan merentang ruang",
                "Selalu memiliki dua vektor",
                "Semua elemennya nol",
                "Tidak memiliki dimensi"
              ],
              0,
              "Basis adalah himpunan bebas linear yang merentang ruang."
            ]
          ]
        }
      ]
    }
  ]
};
