# KIPOP DLH Kota Malang — Versi Full Dokumen (PRD + UX Skill)

Sistem Informasi Geografis Pohon Penghijauan Kota Malang (KIPOP) berbasis web yang dikembangkan menggunakan pendekatan **PRD + UX Engineering Specification** untuk Dinas Lingkungan Hidup (DLH) Kota Malang.

- **Live Website (Vercel):** https://my-project-ri-fulldokumen.vercel.app
- **Repositori Versi PRD Only:** https://github.com/Cameiliaa/KIPOP-VERSI-PRD-README
- **Pengembang / Peneliti UX:** Cameilia Dwiyanti Suwarni (NIM: 202310370311168)
- **Mata Kuliah:** Rekayasa Interaksi (UX)

---

## 1. Latar Belakang & Permasalahan (Problem Statement)
Berdasarkan hasil riset UX (Worksheet 5–8), warga Kota Malang mengalami kesulitan saat ingin melaporkan pohon rawan tumbang atau memantau sebaran pohon melalui situs lama karena:
1. **Navigasi & Label Ambigu:** Fitur pelaporan tersembunyi di balik istilah *"Afiliasi Pohon"*.
2. **Broken Flow:** Formulir pelaporan mengarahkan pengguna ke *Google Form* eksternal tanpa konteks instansi yang jelas.
3. **Kurangnya Kepercayaan (*User Trust*):** Tidak adanya bukti penerimaan laporan (nomor tiket) dan status tindak lanjut.

## 2. Tujuan Produk & Persona Utama
- **Persona:** Dimas Setyawan (26 tahun, komuter perkotaan aktif pengguna *smartphone*).
- **Tujuan:** Memungkinkan warga menemukan pohon melalui peta GIS/Street View, melaporkan pohon berisiko secara langsung di dalam situs dengan GPS dan foto, serta menerima nomor tiket resmi sebagai bukti tindak lanjut DLH Kota Malang.

## 3. Fitur Utama
1. **Beranda KIPOP:** Hero banner dengan CTA utama *"Jelajahi Peta Pohon"*, statistik penghijauan (`229` Zona, `3.958` Pohon Terdata, `19` Spesies), spesies dominan, dan galeri lokasi hijau.
2. **Peta Interaktif & Street View:** Pencarian nama/ID pohon, toggle *Peta Vektor / Satelit*, legenda status kesehatan (*Sangat Sehat, Sehat, Sakit Ringan, Sakit Parah*), kartu detail pohon (`ID: MLG-TR-1042`), dan tampilan *Street View*.
3. **Katalog Spesies:** Direktori pohon peneduh Kota Malang (*Mahoni, Trembesi, Palem Raja, Tanjung, Ki Acret*) beserta karakteristik fisik dan manfaat ekologis.
4. **Lapor Pohon Terintegrasi:** Pemisahan 2 tab (**Lapor Kondisi Pohon** vs **Pengajuan Afiliasi Organisasi**), auto-GPS, unggah foto (maks. 10MB), modal konfirmasi pengiriman, dan modal sukses berisi **Nomor Tiket (`#KP-8829`)**.
5. **Kontak DLH Kota Malang:** Alamat kantor resmi, jam operasional, email (`dlh@malangkota.go.id`), dan Call Center `(0341) 369377`.

---

## 4. Perbandingan: PRD Only vs PRD + UX Skill

| Aspek Penilaian | Versi PRD Only (`KIPOP-VERSI-PRD-README`) | Versi PRD + UX Skill (`KIPOP-VERSI-FULLDOKUMEN`) |
| :--- | :--- | :--- |
| **Kejelasan Navigasi** | Menu dasar mengikuti daftar fitur PRD tanpa penekanan hierarki visual. | Navbar konsisten (*Beranda, Peta Interaktif, Katalog Spesies, Lapor Pohon, Kontak*) dengan tombol CTA hijau kontras. |
| **Pemisahan Alur Tugas** | Formulir pelaporan dan kemitraan masih berpotensi membingungkan pengguna baru. | Dipisahkan secara tegas menjadi 2 tab: *Lapor Kondisi Pohon* (warga) dan *Pengajuan Afiliasi Organisasi* (kemitraan). |
| **Feedback & User Trust** | Pengiriman form minimal tanpa dialog verifikasi ulang atau nomor tiket jelas. | Dilengkapi modal konfirmasi (*"Ya, Kirim Laporan"* / *"Cek Kembali"*) dan modal sukses dengan **Nomor Tiket `#KP-8829`** serta status *Dalam Antrean Peninjauan*. |
| **Dokumentasi Teknis & UX** | Hanya memuat `README.md` (PRD) dan `CHANGELOG.md`. | Lengkap dengan `ACCEPTANCE-CRITERIA.md`, `AGENTS.md`, `DESIGN-SYSTEM.md`, `INTERACTION-SPEC.md`, `UX-SPEC.md`, dan `DECISIONS.md`. |

---

## 5. Struktur Dokumentasi
- `README.md` — Product Requirements Document (PRD) & perbandingan versi
- `CHANGELOG.md` — Riwayat pembaruan proyek
- `ACCEPTANCE-CRITERIA.md` — Kriteria penerimaan fitur (Given-When-Then)
- `AGENTS.md` — Panduan aturan bagi AI Coding Agent
- `DESIGN-SYSTEM.md` — Palet warna, tipografi, dan komponen UI
- `INTERACTION-SPEC.md` — Spesifikasi interaksi & transisi layar
- `UX-SPEC.md` — Arsitektur informasi & User Flow