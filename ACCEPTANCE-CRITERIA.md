# Acceptance Criteria — KIPOP DLH Kota Malang

## 1. Navigasi & Beranda
- **AC-01:** *Given* pengguna membuka beranda KIPOP, *When* halaman selesai dimuat, *Then* navbar menampilkan 5 menu utama (*Beranda, Peta Interaktif, Katalog Spesies, Lapor Pohon, Kontak*) dan tombol CTA *"Jelajahi Peta Pohon"* terlihat jelas.

## 2. Peta Interaktif & Street View
- **AC-02:** *Given* pengguna berada di halaman Peta Interaktif, *When* pengguna memilih pin pohon atau mencari ID pohon, *Then* sistem menampilkan kartu detail pohon (nama lokal, nama latin, ID, tinggi, diameter, lokasi, status kesehatan) beserta tombol *"Lihat Street View"*.
- **AC-03:** *Given* pengguna mengklik *"Peta Vektor"* atau *"Satelit"*, *When* toggle berubah, *Then* tampilan peta menyesuaikan mode yang dipilih.

## 3. Formulir Lapor Pohon Terintegrasi
- **AC-04:** *Given* pengguna membuka halaman *Lapor Pohon*, *When* pengguna melihat bagian formulir, *Then* tersedia dua tab terpisah yaitu *"Lapor Kondisi Pohon"* (aktif default) dan *"Pengajuan Afiliasi Organisasi"*.
- **AC-05:** *Given* pengguna mengunggah foto kondisi pohon, *When* ukuran file melebihi 10MB, *Then* sistem menampilkan validasi batas maksimal ukuran file 10MB.
- **AC-06:** *Given* pengguna mengisi formulir lengkap dan menekan *"Kirim Laporan Pohon"*, *When* modal konfirmasi muncul dan pengguna menekan *"Ya, Kirim Laporan"*, *Then* sistem menampilkan modal sukses berisi **Nomor Tiket (`#KP-xxxx`)** dan status *"Dalam Antrean Peninjauan"*.

## 4. Katalog Spesies & Kontak
- **AC-07:** *Given* pengguna membuka *Katalog Spesies*, *When* pengguna menekan *"Detail Spesies"*, *Then* halaman menampilkan karakteristik fisik, manfaat ekologis, dan tombol pintasan ke Peta GIS.
- **AC-08:** *Given* pengguna membuka halaman *Kontak*, *When* halaman dimuat, *Then* alamat kantor DLH Kota Malang (`Jl. Bingkil No. 1`), jam operasional, email (`dlh@malangkota.go.id`), dan call center `(0341) 369377` tampil lengkap.