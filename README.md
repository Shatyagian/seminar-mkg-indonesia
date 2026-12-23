# Seminar MKG Indonesia

Landing page statis untuk rangkaian **Seminar MKG Indonesia** — tiga seminar implantologi di Jakarta sepanjang tahun 2027 beserta halaman detail, informasi harga, SKP, dan pendaftaran pesertanya.

**Situs production:** https://seminar.mkgindonesia.tech/

## Ini Apa dan Untuk Apa

Repositori ini berisi kode situs yang menjadi halaman informasi sekaligus jalur pendaftaran tiga seminar berikut:

| Seminar | Pembicara | Tanggal | Lokasi |
| --- | --- | --- | --- |
| Mastery Series | Dr. Jeon Inseong (Korea) | 24 Januari 2027 | Swissotel PIK Avenue, Jakarta Utara |
| One Implant — *How Much Difference Can One Implant Make?* | Prof. Meekyoung Son, DDS, MSD, PhD | 31 Januari 2027 | Hotel JS Luwansa, Jakarta Selatan |
| ISID 9 Pre-Symposium | Dr. Ignatius Ronny Halim | 3 November 2027 | Hotel JS Luwansa, Jakarta Selatan |

Pengunjung membaca ringkasan tiap seminar di halaman utama, membuka halaman detailnya untuk materi, harga, dan FAQ, lalu melanjutkan pendaftaran lewat tombol WhatsApp panitia. Setiap tombol WhatsApp membawa pesan otomatis yang sudah terisi nama seminar yang dipilih, agar panitia langsung tahu peserta mendaftar ke acara mana.

## Fitur Halaman

- **Carousel poster seminar** yang berganti otomatis di halaman utama, setiap poster tertaut ke halaman detail seminarnya
- **Kartu dokter timbul** — foto pembicara menonjol keluar dari kartu seminarnya di halaman utama
- **Halaman detail per seminar** — materi dibedah per topik, profil pembicara, info acara, dan panel harga
- **Blok SKP** di halaman Mastery Series dan One Implant: QR code verifikasi registrasi resmi SIAKPEL Kemkes plus tombol download dokumen SKP (PDF)
- **Section "Seminar-Seminar Kami dan Testimonial"** — kartu video berisi poster postingannya, terhubung keluar ke Instagram: testimoni dan recap acara yang sudah berjalan, serta pengumuman upcoming event
- **FAQ dokter** di semua halaman: dapat SKP atau tidak, dapat sertifikat atau tidak, benefit yang didapat, dan apa saja yang dipelajari — jawabannya disesuaikan dengan data resmi tiap seminar

## Teknologi

Situs ini sengaja dibuat **tanpa framework dan tanpa build step**: HTML, CSS, dan JavaScript vanilla murni, dengan font dari Google Fonts (Syne, Archivo, Instrument Serif, IBM Plex Mono). Tidak ada `package.json`, tidak ada proses kompilasi — file yang Anda lihat di repo adalah file yang disajikan apa adanya.

Untuk production, situs disajikan oleh **nginx** lewat `Dockerfile` di repo ini, di-deploy oleh **Coolify** ke subdomain `seminar.mkgindonesia.tech`.

## Menjalankan Secara Lokal

Cukup klon repo ini lalu buka `index.html` di browser, atau jalankan server statis lokal apa pun:

```bash
git clone https://github.com/Shatyagian/seminar-mkg-indonesia.git
cd seminar-mkg-indonesia
python -m http.server 8000
# lalu buka http://localhost:8000
```

Semua referensi file bersifat relatif (`assets/…`), jadi situs bekerja dari folder mana pun tanpa konfigurasi tambahan.

## Deployment

Alurnya: edit → commit → push ke branch `main` → deploy di Coolify (build pack Dockerfile, port 80, domain `seminar.mkgindonesia.tech`). Repo GitHub ini adalah satu-satunya sumber file situsnya.

## Struktur Folder

```
.
├── index.html              Halaman utama (hero, carousel, kartu seminar,
│                           tabel perbandingan, testimoni, FAQ)
├── mastery-series.html     Detail Mastery Series — Dr. Jeon Inseong
├── one-implant.html        Detail One Implant — Prof. Meekyoung Son
├── isid-9.html             Detail ISID 9 Pre-Symposium — Dr. Ignatius Ronny Halim
├── Dockerfile              Image nginx untuk deployment Coolify
└── assets/
    ├── style.css           Seluruh gaya tampilannya (tema gelap, aksen biru)
    ├── script.js           Countdown, carousel poster, animasi masuk, marquee
    ├── logo-mkg-*.png      Logo MKG (header/footer + favicon)
    ├── dokter-*.png        Potongan foto dokter untuk kartu timbul
    ├── testimoni-*.jpg     Thumbnail video testimoni & upcoming event
    ├── skp-*-qr.png        QR code registrasi SKP Kemkes
    └── SKP-*.pdf           Dokumen SKP untuk tombol download
```

## Catatan

- QR code dan tombol download SKP mengarah ke dokumen registrasi resmi di SIAKPEL Kemkes; salinan PDF di folder `assets/` adalah salinan dari dokumen resmi tersebut untuk unduhan satu klik
- Video testimoni dan upcoming event tertaut ke postingan Instagram penyelenggara dan ditonton langsung di Instagram
- Repositori ini publik untuk keperluan deployment. Hak cipta konten seminar ada pada penyelenggara.

© 2027 MKG Indonesia.
