# 🌴 EKSPEDISI PUASA SUNAH – Petualangan di Pulau Hikmah

### Media Pembelajaran Interaktif (MPI) Pendidikan Agama Islam dan Budi Pekerti

| Informasi | Keterangan |
|---|---|
| Sasaran | Fase C (Kelas V–VI Sekolah Dasar) |
| Materi | Mengamalkan Puasa Sunah (Bab 9 Buku PAI dan BP Kelas VI) |
| Pengembang | **Andriansyah Qutby** |
| Versi | 1.0.1 (perbaikan stabilitas) |
| Platform | Aplikasi web interaktif |

---

## 1. Selamat Datang di Pulau Hikmah!

**Ekspedisi Puasa Sunah – Petualangan di Pulau Hikmah** adalah media pembelajaran interaktif berbasis web yang mengajak kamu menjelajahi lima lokasi penuh pengetahuan dan tantangan bersama Kaka. Melalui cerita, ilustrasi menarik, permainan interaktif, dan kuis seru, kamu akan mempelajari pengertian, jenis, waktu pelaksanaan, ketentuan, dalil, serta keutamaan puasa sunah. Kumpulkan lencana pengetahuan, selesaikan setiap misi, dan jadikan pengalaman belajar PAI lebih seru, bermakna, dan menyenangkan!

### Tujuan Pembelajaran

Setelah mengikuti petualangan ini, kamu diharapkan mampu:

- Menjelaskan pengertian puasa dan puasa sunah.
- Mengenali beberapa jenis puasa sunah serta waktu pelaksanaannya.
- Memahami ketentuan niat, dalil, dan keutamaan puasa sunah.
- Menunjukkan sikap ikhlas, jujur, menghargai orang lain, dan tidak riya.
- Menumbuhkan motivasi untuk mengenal dan mengamalkan puasa sunah sesuai kemampuan.

### Materi yang Dipelajari

Materi mencakup pengertian puasa, jenis-jenis puasa sunah, waktu pelaksanaan, ketentuan niat, dalil, keutamaan, serta penerapan nilai-nilai akhlak mulia dalam kehidupan sehari-hari.

---

## 2. Alur Petualangan dan Fitur Pembelajaran

Jelajahi lima zona berikut secara bertahap:

1. **Misi 1 – Pantai Pengetahuan:** Mengenal pengertian puasa dan puasa sunah serta membandingkan puasa wajib dengan puasa sunah.
2. **Misi 2 – Hutan Kalender:** Mengenal delapan jenis puasa sunah—Syawal, Senin-Kamis, Arafah, Asyura, Tasu'a, Ayyamul Bidh, Daud, dan Syakban—serta waktu pelaksanaannya.
3. **Misi 3 – Gua Hadis:** Mempelajari ketentuan niat, dalil, dan keutamaan puasa sunah, termasuk keutamaan pintu surga Ar-Rayyan.
4. **Misi 4 – Desa Inspirasi:** Berlatih menerapkan sikap ikhlas, jujur, menghormati sesama, dan tidak riya melalui situasi kehidupan sehari-hari.
5. **Misi 5 – Puncak Kebiasaan:** Mengikuti kuis akhir untuk menguji pemahaman materi dari misi sebelumnya.

Fitur pembelajaran yang tersedia meliputi:

- Cerita dan pendampingan karakter Kaka.
- Ilustrasi dan suasana petualangan di lima zona.
- Ruang materi dan aktivitas interaktif.
- Tantangan serta kuis untuk mengukur pemahaman.
- Lencana pengetahuan sebagai pencapaian misi.
- Rapor atau ringkasan hasil belajar dan refleksi.

---


### Catatan Perbaikan Versi 1.0.1

- Skor misi 1–5 dicatat berdasarkan hasil aktivitas/kuis yang benar-benar dikerjakan, bukan angka tetap.
- Ambang kelulusan aktivitas pilihan ganda dan studi kasus diseragamkan menjadi 60; aktivitas mencocokkan/mengelompokkan hanya dinyatakan selesai setelah seluruh pasangan/kategori benar.
- Penyelesaian misi 5 dan pencatatan lencana puncak dilakukan setelah pengguna mengonfirmasi klaim lencana.
- Data progres lama tetap dibaca dengan penggabungan struktur default untuk mengurangi risiko data lama yang tidak lengkap.
- Preferensi suara disimpan, dan modal bantuan dapat ditutup melalui tombol tutup, klik area luar, atau tombol Escape.
- Konfirmasi mulai ulang dan zona terkunci menggunakan modal di dalam aplikasi, bukan dialog bawaan browser.

## 3. Cara Menjalankan Aplikasi

1. Unduh atau ekstrak folder proyek **EKSPEDISI_PUASA_SUNAH**.
2. Buka folder hasil ekstraksi.
3. Jalankan file **`index.html`** menggunakan peramban web modern, seperti Google Chrome, Microsoft Edge, Mozilla Firefox, atau Safari.
4. Ikuti petunjuk pada layar, masukkan nama panggilan, lalu mulai petualangan dari peta Pulau Hikmah.

**Catatan:** Penggunaan secara offline bergantung pada kelengkapan berkas proyek dan teknologi yang digunakan oleh versi aplikasi. Jika ada fitur atau aset yang tidak tampil, pastikan seluruh folder dan berkas pendukung tetap berada pada struktur aslinya. Gunakan peramban versi terbaru untuk pengalaman terbaik.

---

## 4. Struktur Folder Proyek

```text
EKSPEDISI_PUASA_SUNAH/
├── index.html                  # Berkas utama aplikasi
├── README.md                   # Dokumentasi dan panduan penggunaan
├── css/
│   ├── main.css                # Tema warna, tipografi, dan reset CSS
│   ├── layout.css              # Tata letak layar dan kontainer
│   ├── components.css          # Komponen antarmuka
│   ├── animations.css          # Animasi dan transisi
│   └── responsive.css          # Penyesuaian berbagai ukuran layar
├── js/
│   ├── data.js                 # Data materi dan bank soal
│   ├── storage.js              # Penyimpanan data lokal
│   ├── audio.js                # Pengelolaan audio
│   ├── scoring.js              # Penskoran dan predikat
│   ├── feedback.js             # Umpan balik dan lencana
│   ├── quiz.js                 # Interaksi kuis
│   ├── materi.js               # Pengelolaan ruang materi
│   ├── missions.js             # Logika misi dan tantangan
│   ├── navigation.js           # Navigasi antarlayar
│   └── app.js                  # Inisialisasi aplikasi
├── assets/
│   ├── characters/             # Aset karakter Kaka
│   ├── backgrounds/            # Latar belakang zona misi
│   ├── maps/                   # Peta Pulau Hikmah
│   ├── badges/                 # Aset lencana
│   ├── icons/                  # Ikon antarmuka
│   ├── objects/                # Elemen dekoratif
│   ├── ui/                     # Aset antarmuka
│   └── audio/                  # Aset audio
└── docs/                       # Dokumentasi pendukung proyek
```

*Catatan: Daftar di atas merupakan gambaran struktur proyek. Nama folder atau berkas dapat berbeda mengikuti paket aplikasi yang dibagikan.*

---

## 5. Tata Suara dan Teknologi

Voice-over narasi diputar dari rekaman WAV yang disertakan di folder `assets/audio/narration/`. Aplikasi tidak menggunakan Google TTS, Web Speech, atau fallback suara sintetis untuk narasi. Musik latar tersedia di `assets/audio/music/`; efek suara antarmuka dapat menggunakan Web Audio API. Pemutaran audio dapat memerlukan interaksi pengguna terlebih dahulu sesuai kebijakan browser.

---

## 6. Privasi dan Penyimpanan Data

Apabila aplikasi menggunakan penyimpanan lokal peramban (`localStorage`), data permainan seperti nama panggilan atau progres dapat tersimpan pada perangkat yang digunakan. Data tersebut dapat hilang jika penyimpanan situs dibersihkan atau aplikasi dibuka pada perangkat/peramban lain. Hindari memasukkan informasi pribadi yang tidak diperlukan.

---

## 7. Keterangan Ilustrasi dan Hak Cipta

Audio, gambar dan ilustrasi visual dalam aplikasi ini dibuat dengan bantuan teknologi **Artificial Intelligence (AI)** dan digunakan sebagai elemen pendukung media pembelajaran. Materi pembelajaran disusun dengan mengacu pada Buku Pendidikan Agama Islam dan Budi Pekerti Kelas VI SD, Bab 9, serta perlu digunakan dengan tetap memperhatikan ketepatan pemahaman dan sumber rujukan.

---

## 8. Kredit Pengembang

**Pengembang:** Andriansyah, S.Pd.I

Terima kasih telah menjelajahi Pulau Hikmah bersama Kaka. Selamat belajar, selamat menyelesaikan misi, dan semoga pengetahuan yang diperoleh dapat menginspirasi kebiasaan baik dalam kehidupan sehari-hari!
