# Task Plan - Portofolio Fotografi

## Tujuan

Membangun website portofolio fotografi statis, mobile-first, editorial, dan mudah dirawat dengan Astro, `content/portfolio.json`, GitHub Pages, serta GitHub Actions.

## Keputusan Awal

- Framework: Astro.
- Styling: CSS biasa dengan CSS variables.
- Konten: satu file JSON di `content/portfolio.json`.
- Rilis awal: MVP dengan minimal 3 seri.
- Hosting: GitHub Pages.
- Lightbox: implementasi ringan sendiri bila kompleksitas PhotoSwipe tidak dibutuhkan.
- Keputusan yang masih menunggu konfirmasi:
  - Nama dan brand fotografer.
  - Nama seri pertama dan jumlah foto.
  - Tema visual final.
  - Bahasa situs.
  - Bentuk URL GitHub Pages.
  - Watermark.
  - Metode kontak aktif.

## Tahap M0 - Persiapan Konten

### Tugas

1. Tentukan nama fotografer atau brand.
2. Tentukan 3 seri minimal untuk rilis pertama.
3. Kurasi 8-20 foto per seri.
4. Siapkan versi foto publik:
   - sisi panjang maksimal 3000px;
   - kualitas export sekitar 85;
   - hapus RAW dan foto berukuran asal dari repository.
5. Susun judul, lokasi, tahun, deskripsi, caption, dan urutan foto.
6. Siapkan bio singkat, foto diri atau foto alat, dan tautan kontak.
7. Pilih foto hero dan foto cover untuk setiap seri.

### Selesai jika

- Teks dan foto siap digunakan.
- Struktur folder per seri konsisten.
- Tidak ada RAW atau foto >100 MB yang disiapkan untuk commit.

## Tahap M1 - Fondasi Proyek

### Tugas

1. Inisialisasi proyek Astro.
2. Buat struktur folder:
   - `content/portfolio.json`
   - `photos/<slug>/`
   - `src/components/`
   - `src/layouts/`
   - `src/pages/`
   - `public/`
   - `.github/workflows/deploy.yml`
3. Buat skema dan contoh data JSON untuk:
   - identitas situs;
   - hero;
   - seri;
   - foto;
   - caption;
   - layout blok.
4. Tambahkan CSS variables untuk warna, tipografi, spacing, dan breakpoint.
5. Buat layout utama dan metadata dasar.

### Selesai jika

- Astro build berhasil.
- Data JSON dapat dibaca oleh halaman statis.
- Tidak ada dependensi berat yang tidak diperlukan.

## Tahap M2 - Komponen Visual dan Beranda

### Tugas

1. Bangun hero layar penuh:
   - foto hero;
   - judul `PORTFOLIO` / `PHOTOGRAPHY`;
   - nama fotografer;
   - tagline/periode;
   - indikator scroll;
2. Buat section Daftar Isi / Contents.
3. Buat kartu seri bernomor dengan cover, nama, dan jumlah foto.
4. Gunakan layout responsif:
   - mobile 2 kolom;
   - desktop 3-4 kolom.
5. Implementasikan link kartu ke `/series/<slug>/`.
6. Pastikan hero dan cover menggunakan ukuran gambar responsif.

### Selesai jika

- Hero terlihat jelas pada viewport mobile pertama.
- Semua seri terdaftar dan dapat dibuka.
- Tautan dan layout bekerja pada 360px, 768px, 1280px, dan 1920px.

## Tahap M3 - Halaman Seri

### Tugas

1. Buat halaman dinamis `/series/<slug>/`.
2. Bangun header seri:
   - nomor;
   - judul;
   - deskripsi;
   - lokasi;
   - tahun.
3. Implementasikan layout foto `full`, `pair`, `grid`, dan `split` untuk MVP.
4. Tambahkan fallback masonry atau justified grid bila layout tidak ditentukan.
5. Tambahkan caption per foto bila tersedia.
6. Tambahkan navigasi seri sebelumnya dan berikutnya.
7. Tambahkan tautan kembali ke Daftar Isi yang selalu terjangkau.
8. Implementasikan layout editorial `trio` pada tahap M2 editorial bila waktu memungkinkan.

### Selesai jika

- Minimal 3 seri memiliki halaman yang dapat dibuka.
- Foto dan teks tidak melompat saat loading.
- Urutan foto sesuai data JSON.
- Semua caption memiliki `alt` teks.

## Tahap M4 - Lightbox

### Tugas

1. Buat overlay lightbox dengan latar gelap.
2. Buka lightbox saat foto diklik.
3. Tambahkan navigasi:
   - swipe di mobile;
   - panah kiri-kanan di desktop;
   - keyboard;
   - tombol tutup dan swipe ke bawah.
4. Tambahkan caption dan counter `n / total`.
5. Gunakan versi medium atau large hanya saat lightbox dibuka.
6. Sinkronkan URL ke `#photo-<id>` agar foto dapat dibagikan.
7. Tutup lightbox melalui Escape dan tombol tutup.

### Selesai jika

- Lightbox dapat dibuka, dinavigasi, dan ditutup di mobile maupun desktop.
- Navigasi tidak menggeser halaman latar.
- Caption dan nomor foto benar.

## Tahap M5 - About dan Kontak

### Tugas

1. Buat halaman `/about/`.
2. Tambahkan foto diri atau foto alat.
3. Tambahkan bio, gaya fotografi, dan minat.
4. Tambahkan tombol Instagram dan email.
5. Tambahkan WhatsApp bila diputuskan aktif.
6. Tambahkan footer kontak konsisten di setiap halaman.

### Selesai jika

- Tombol kontak memiliki link yang valid.
- Informasi pemilik terlihat jelas.
- Footer muncul di beranda, seri, dan About.

## Tahap M6 - Optimasi Gambar dan Konten

### Tugas

1. Buat script build untuk menghasilkan:
   - thumbnail sekitar 600px;
   - medium sekitar 1600px;
   - large sekitar 2560px;
   - WebP/AVIF dengan fallback JPEG.
2. Baca dimensi asli foto untuk mengisi width dan height.
3. Tambahkan placeholder warna dominan atau blur.
4. Terapkan lazy-load pada foto di bawah hero.
5. Tambahkan `srcset` dan `sizes` responsif.
6. Pastikan tidak ada foto publik >3 MB.
7. Opsional: hapus metadata EXIF GPS saat build.

### Selesai jika

- Ukuran data yang dikirim sesuai kebutuhan layout dan perangkat.
- Tidak ada CLS signifikan saat foto dimuat.
- Tidak ada foto publik berukuran sisi panjang >2560px kecuali master disimpan di luar repo.

## Tahap M7 - SEO dan Sharing

### Tugas

1. Tambahkan title dan meta description per halaman.
2. Buat og-image default dan og-image per seri bila tersedia.
3. Tambahkan favicon.
4. Tambahkan teks hak cipta di footer.
5. Pastikan URL, heading, dan struktur halaman dapat dipahami mesin pencari.

### Selesai jika

- Setiap halaman memiliki metadata unik.
- Preview link menampilkan gambar dan judul yang relevan.

## Tahap M8 - Deploy dan CI/CD

### Tugas

1. Tambahkan `.github/workflows/deploy.yml`.
2. Konfigurasi base path GitHub Pages.
3. Pastikan push ke `main` memicu build dan deploy.
4. Uji URL hasil deployment di desktop dan mobile.
5. Uji membuka tautan langsung dari browser Instagram.

### Selesai jika

- Push ke `main` menghasilkan deployment otomatis.
- Situs dapat dibuka tanpa error dari Android dan iPhone.
- URL GitHub Pages sesuai keputusan repo/domain.

## Tahap M9 - QA dan Aksesibilitas

### Tugas

1. Uji mobile pada 360px.
2. Uji tablet pada 768px.
3. Uji desktop pada 1280px dan 1920px.
4. Uji Chrome, Safari, Firefox, Instagram Android, dan Instagram iOS.
5. Uji keyboard pada lightbox.
6. Uji `prefers-reduced-motion`.
7. Uji kontras teks AA.
8. Uji semua gambar memiliki `alt` teks dan tidak memiliki alt kosong yang tidak disengaja.
9. Jalankan Lighthouse Mobile untuk:
   - Performance;
   - Accessibility;
   - SEO;
   - Best Practices.

### Selesai jika

- Lighthouse Mobile Performance >=90 untuk target MVP.
- LCP <2.5 detik di 4G.
- Beranda tanpa foto lazy <500 KB.
- JS total <50 KB.
- Tidak ada broken link, gambar, atau navigasi.

## Alur Kerja Menambah Seri Baru

1. Buat folder `photos/<slug>/`.
2. Tambahkan foto yang sudah diekspor dan dioptimalkan.
3. Tambahkan entri seri dan blok foto ke `content/portfolio.json`.
4. Jalankan build lokal.
5. Commit dan push ke `main`.
6. GitHub Actions membangun dan deploy otomatis.

## Kriteria Penerimaan MVP

- [ ] Minimal 3 seri tampil di beranda dan dapat dibuka.
- [ ] Hero muncul dalam <2.5 detik pada koneksi 4G.
- [ ] Situs dapat dibuka dari Instagram Android dan iPhone.
- [ ] Lightbox mendukung swipe, panah, keyboard, Escape, dan tombol tutup.
- [ ] Menambah seri hanya membutuhkan folder foto dan satu entri data.
- [ ] Tombol Instagram dan email berfungsi.
- [ ] Tidak ada foto berukuran >3 MB yang dikirim ke pengunjung.
- [ ] Lighthouse Mobile Performance >=90.
- [ ] Footer kontak terlihat di semua halaman.
- [ ] Tidak ada RAW atau EXIF lokasi sensitif di repository.

## Urutan Eksekusi yang Disarankan

1. M0 Persiapan konten.
2. M1 Fondasi proyek dan data.
3. M2 Beranda dan navigasi.
4. M3 Halaman seri.
5. M4 Lightbox.
6. M5 About dan kontak.
7. M6 Optimasi gambar.
8. M7 SEO dan sharing.
9. M8 Deploy.
10. M9 QA dan evaluasi MVP.

## Rilis Berikutnya

### M2 Editorial

- Layout `trio` dan `split` lengkap.
- Selected Works lintas seri.
- Animasi halus saat scroll.
- OG image per seri.

### M3 Poles

- Analitik opsional.
- Custom domain.
- Deep-link foto yang lebih matang.
- Penghapusan EXIF GPS otomatis.
- Optimasi dan validasi Lighthouse menyeluruh.
