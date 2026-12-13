# Redesign UI/UX & Prototype Web KIPOP DLH Kota Malang

Portal **KIPOP Malang (Sistem Informasi Geografis Pohon Penghijauan Kota Malang)** merupakan prototipe antarmuka web interaktif untuk mendukung Dinas Lingkungan Hidup (DLH) Kota Malang dalam inventarisasi, pemantauan kesehatan, edukasi spesies botani, serta pelaporan kondisi pohon di ruang terbuka hijau secara partisipatif.

## Pembuat

- **Cameilia Dwiyanti Suwarni** — NIM `202310370311168`

## Masalah UX yang Diselesaikan

1. **Fragmentasi Informasi Geospasial Pohon**: Sebelumnya masyarakat kesulitan menemukan lokasi, identitas botani, dan status kesehatan pohon peneduh di jalan maupun taman kota. Peta interaktif berbasis Leaflet.js kini menyatukan pencarian berdasarkan nama lokal, nama ilmiah, atau ID pohon beserta legenda status yang jelas.
2. **Alur Pelaporan Lapangan yang Rumit**: Warga sering kesulitan menentukan titik koordinat pohon bermasalah. Prototipe ini menyediakan fitur peta mini interaktif dan tombol *Gunakan Lokasi GPS Saya*, validasi ukuran foto, modal konfirmasi sebelum kirim, serta nomor tiket antrean peninjauan otomatis.
3. **Keterhubungan Antar Fitur**: Pengguna dapat berpindah langsung dari kartu detail pohon di peta menuju tampilan *Street View*, rincian spesies di katalog, atau formulir pelaporan dengan lokasi yang terisi otomatis.

## Fitur Utama

- **Beranda Informatif**: Hero banner Kota Malang, ringkasan statistik penghijauan (229 Zona, 3.958 Pohon Terdata, 19 Spesies), daftar spesies dominan, dan galeri lokasi hijau interaktif.
- **Peta Interaktif GIS Kota Malang**: Integrasi Leaflet.js berpusat di Kota Malang (`-7.9797, 112.6304`), pergantian mode **Peta Vektor** dan **Satelit**, pencarian & filter status kesehatan, legenda interaktif, kartu detail pohon, serta modal simulasi **Street View** Koridor Jl. Ijen Boulevard.
- **Katalog & Detail Spesies**: Pencarian nama umum/latin, filter tipe pohon & status konservasi, serta halaman detail karakteristik fisik, manfaat ekologis, dan pintasan lihat lokasi spesies di peta GIS.
- **Layanan Pelaporan & Afiliasi RTH**: Dua tab interaktif (*Lapor Kondisi Pohon* dan *Pengajuan Afiliasi Organisasi*), pemilih koordinat peta mini, simulasi GPS, validasi formulir & berkas unggahan (maks. 10 MB), modal konfirmasi, dan modal tiket konfirmasi.
- **Kontak Resmi DLH Kota Malang**: Informasi alamat kantor, jam operasional, email, call center, media sosial, serta peta lokasi kantor DLH Kota Malang.

## Struktur Folder Proyek

```text
├── index.html          # Struktur HTML utama portal KIPOP Malang
├── css/
│   └── style.css       # Custom CSS (tipografi, animasi modal, gaya peta)
├── js/
│   ├── data.js         # Data spesies, titik pohon Kota Malang, dan galeri
│   └── app.js          # Logika navigasi, peta Leaflet.js, filter, GPS, & modal
├── src/assets/images/  # Aset gambar lokasi & spesies pohon
└── README.md           # Dokumentasi proyek
```

## Cara Menjalankan Website

### 1. Menjalankan Secara Langsung (Lokal / Static Server)

1. Unduh atau clone repositori proyek ini ke komputer Anda.
2. Buka folder proyek menggunakan VS Code atau terminal, lalu jalankan web server lokal (misalnya ekstensi **Live Server** di VS Code, atau perintah `npx serve .` / `python3 -m http.server 8080`).
3. Akses melalui browser di alamat server lokal (contoh: `http://localhost:8080`).

### 2. Publikasi melalui GitHub Pages

1. Unggah seluruh isi folder proyek (`index.html`, `css/`, `js/`, `src/`, `README.md`) ke repositori GitHub.
2. Buka **Settings → Pages** pada repositori GitHub Anda.
3. Pada bagian **Build and deployment**, pilih **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
4. Tunggu beberapa saat hingga tautan GitHub Pages aktif dan website siap diakses publik.
