# Interaction Specification — KIPOP DLH Kota Malang

## 1. Alur Navigasi & Perpindahan Halaman
- **Navbar:** Klik menu (*Beranda, Peta Interaktif, Katalog Spesies, Lapor Pohon, Kontak*) berpindah tampilan seketika dengan indikator aktif (garis bawah / warna hijau tegas).
- **Hero CTA:** Klik *"Jelajahi Peta Pohon"* langsung membuka halaman *Peta Interaktif*.

## 2. Interaksi Peta & Street View
- **Klik Pin Pohon:** Membuka panel/kartu detail pohon dengan transisi halus (*fade/slide*).
- **Filter & Pencarian:** Mengetik nama pohon/jalan/ID menyaring titik secara dinamis.
- **Mode Street View:** Klik *"Lihat Street View"* membuka tampilan jalan dengan tombol *"← Kembali ke Peta"*.

## 3. Interaksi Formulir Lapor Pohon
- **Tab Switcher:** Beralih antara *Lapor Kondisi Pohon* dan *Pengajuan Afiliasi Organisasi* tanpa memuat ulang halaman.
- **Tombol "Gunakan Lokasi GPS Saya":** Memberikan umpan balik visual koordinat berhasil terisi.
- **Unggah Foto:** Mendukung *drag & drop* maupun klik pilih file dengan batas maksimal `10MB`.

## 4. State Feedback & Error Handling
- **Modal Konfirmasi:** Muncul saat klik *"Kirim Laporan Pohon"*, menyediakan tombol *"Ya, Kirim Laporan"* (Primary) dan *"Cek Kembali"* (Secondary).
- **Modal Sukses:** Menampilkan ikon centang hijau, **Nomor Tiket (`#KP-8829`)**, dan status *"Dalam Antrean Peninjauan"*.
- **Empty State:** Seluruh kolom pencarian dan input menampilkan *placeholder* contoh pengisian sebelum diketik.