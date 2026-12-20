# AGENTS.md — Panduan AI Coding Agent

Dokumen ini berisi aturan standar bagi AI Coding Agent saat mengembangkan atau memodifikasi antarmuka **KIPOP DLH Kota Malang**.

## 1. Prinsip Utama
- **Prioritaskan Kejelasan UX:** Jangan pernah menggabungkan formulir *Lapor Kondisi Pohon* (warga umum) dan *Pengajuan Afiliasi Organisasi* (kemitraan) dalam satu formulir yang sama. Gunakan komponen **Tab**.
- **Tanpa Broken Flow:** Seluruh proses pelaporan wajib diselesaikan di dalam aplikasi (in-app), dilarang mengarahkan ke Google Forms eksternal.
- **Transparansi & Kepercayaan:** Setiap pengiriman laporan wajib melalui 2 tahap: *Modal Konfirmasi* dan *Modal Sukses dengan Nomor Tiket*.

## 2. Konvensi UI & Kode
- Gunakan warna hijau alam/pemerintahan sebagai aksi utama (`primary CTA`) sesuai `DESIGN-SYSTEM.md`.
- Pastikan setiap halaman memiliki navigasi atas (*navbar*) yang konsisten dan mendukung tampilan responsif (*mobile & desktop*).
- Gunakan bahasa Indonesia yang lugas, ramah warga, dan hindari istilah teknis yang membingungkan.
- Ikuti spesifikasi transisi dan *state* yang tercantum dalam `INTERACTION-SPEC.md` dan `UX-SPEC.md`.