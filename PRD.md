# PRD — Portofolio Fotografi (Web Gallery)

| | |
|---|---|
| **Versi** | 1.0 (draft) |
| **Tanggal** | 13 Desember 2026 |
| **Status** | Draft, menunggu review |
| **Hosting** | GitHub Pages |
| **Pintu masuk utama** | Link di bio Instagram |

---

## 1. Ringkasan

Website portofolio fotografi pribadi berupa **galeri bergaya majalah/editorial**, terinspirasi dari layout buku portofolio cetak (lihat referensi). Situs ini menampilkan foto-foto karya sendiri, dikelompokkan per **proyek/seri** (mis. Landscape, Street, Portrait, Night Sky, Product). Situs di-host gratis di **GitHub Pages**, dan link-nya dipasang di bio Instagram.

Karena hampir semua pengunjung datang dari Instagram, situs harus **mobile-first**, **cepat dibuka di in-app browser Instagram**, dan langsung memperlihatkan foto terbaik di layar pertama.

## 2. Latar Belakang & Masalah

- Instagram memotong foto (rasio 4:5 / 1:1), mengompres kualitas, dan tidak bisa mengelompokkan karya per seri dengan rapi.
- Feed IG bercampur dengan konten lain, jadi sulit untuk menunjukkan "karya terbaik" secara terkurasi.
- Dibutuhkan satu tempat yang terlihat profesional, seperti buku portofolio, yang bisa dibagikan ke calon klien, kolaborator, atau teman.

## 3. Tujuan

| # | Tujuan | Indikator Keberhasilan |
|---|---|---|
| G1 | Menampilkan karya terbaik secara terkurasi dan estetis | Pengunjung melihat ≥ 1 seri penuh |
| G2 | Cepat dibuka dari bio IG di HP | Foto pertama tampil < 2,5 detik di 4G (LCP) |
| G3 | Mudah ditambah foto baru tanpa ngoding ulang | Tambah 1 seri baru < 10 menit (taruh file + edit 1 file data) |
| G4 | Gratis dan mudah dirawat | Hosting Rp0 via GitHub Pages, tanpa server/database |
| G5 | Mengarahkan pengunjung untuk menghubungi | Tombol kontak/IG/email terlihat di setiap halaman |

### Bukan Tujuan (Out of Scope v1)

- Toko online / jual print.
- Login, CMS admin, atau upload dari browser.
- Komentar dan like.
- Blog panjang.
- Multi-bahasa (v1 cukup satu bahasa; lihat pertanyaan terbuka).

## 4. Target Pengguna

| Persona | Kebutuhan |
|---|---|
| **Follower IG** (mayoritas) | Buka dari HP, scroll cepat, lihat foto besar dan jelas |
| **Calon klien / kolaborator** | Lihat gaya dan konsistensi karya per kategori, cari kontak |
| **Pemilik (Anda)** | Tambah/ubah foto dan seri dengan cepat, tanpa ribet |

## 5. Arah Desain (dari Referensi)

Dua referensi yang digabung:

**Referensi 1 — Monokrom editorial**
- Dominan hitam-putih, foto full-bleed, tipografi sans-serif tebal huruf kapital ("PORTFOLIO / PHOTOGRAPHY").
- Halaman isi (contents) bernomor dengan aksen kuning kecil.
- Layout spread: satu foto besar + 2–3 foto kecil dalam grid, teks deskripsi pendek.
- Kutipan/tagline ("Moments of life 2042–2048").

**Referensi 2 — Bold berwarna**
- Halaman "Summary" berupa grid kotak berwarna, tiap kotak = satu proyek dengan nomor dan nama proyek.
- Judul proyek tebal di pojok, nomor halaman kecil, banyak ruang putih.
- Kombinasi spread: foto penuh setengah halaman + teks kolom.

### Keputusan desain

| Elemen | Spesifikasi |
|---|---|
| Palet | Dasar hitam `#0E0E0E` / putih `#F5F5F2`, abu netral; **1 warna aksen** (default kuning `#F2C230`, dapat diganti). Warna utama datang dari foto itu sendiri. |
| Tipografi | Judul: sans-serif tebal kapital (mis. *Archivo Black* / *Inter Tight 800*). Isi: *Inter* 400. Angka nomor seri dibuat besar. |
| Grid | 12 kolom desktop, 4 kolom mobile, gutter tipis; banyak whitespace. |
| Gaya | "Majalah digital": setiap seri seperti spread buku, bukan sekadar grid thumbnail seragam. |
| Mode | Default gelap (foto terlihat lebih menonjol); halaman seri boleh memakai latar terang seperti referensi 2. |

## 6. Struktur Situs (Sitemap)

```
/                    → Beranda (Cover + Daftar Isi)
/series/<slug>/      → Halaman satu seri/proyek
/about/              → Tentang + Kontak
(lightbox)           → Overlay tampilan foto penuh, bisa dibuka dari mana saja
```

## 7. Kebutuhan Fungsional

### 7.1 Beranda — "Cover"
- **F-01** Hero layar penuh: satu foto unggulan + judul besar `PORTFOLIO` / `PHOTOGRAPHY`, nama fotografer, dan tagline/periode (mis. "Moments of Life 2023–2026").
- **F-02** Indikator scroll ke bawah.
- **F-03** Foto hero bisa diatur dari file data (bukan hardcode).

### 7.2 Beranda — "Contents / Summary"
- **F-04** Grid kartu seri bernomor (`01`, `02`, …) berisi foto sampul, nama seri, dan jumlah foto. Mobile 2 kolom, desktop 3–4 kolom.
- **F-05** Kartu diklik → buka halaman seri.
- **F-06** (Opsional) Section "Selected Works": 6–12 foto terbaik lintas seri dalam layout editorial.

### 7.3 Halaman Seri
- **F-07** Header: nomor seri, judul besar, deskripsi singkat (1–3 kalimat), lokasi/tahun.
- **F-08** Foto ditampilkan dalam **blok layout editorial** yang bisa dipilih per foto/grup di file data:
  - `full` — satu foto full-width
  - `split` — foto + blok teks berdampingan
  - `pair` — dua foto sejajar
  - `trio` — 1 besar + 2 kecil bertumpuk (seperti referensi 1)
  - `grid` — 3–4 foto kecil dalam grid
  - Jika layout tidak ditentukan → otomatis masonry/justified grid sesuai rasio foto.
- **F-09** Caption opsional per foto (judul, lokasi, tahun).
- **F-10** Navigasi "← Seri sebelumnya / Seri berikutnya →" di bawah.
- **F-11** Tombol kembali ke Daftar Isi selalu terjangkau (header sticky di mobile).

### 7.4 Lightbox
- **F-12** Klik foto → tampil penuh dengan latar gelap.
- **F-13** Navigasi: swipe (mobile), tombol panah & keyboard ←/→ (desktop), tutup dengan Esc / tombol ✕ / swipe ke bawah.
- **F-14** Menampilkan caption dan nomor (mis. `3 / 12`).
- **F-15** Memuat versi resolusi lebih tinggi hanya ketika dibuka.
- **F-16** URL berubah sesuai foto (mis. `#photo-3`) agar foto bisa dibagikan langsung.

### 7.5 About & Kontak
- **F-17** Foto diri / foto alat, bio singkat, gaya & minat fotografi, alat yang dipakai (opsional).
- **F-18** Tombol kontak: Instagram, email (`mailto:`), WhatsApp (opsional).
- **F-19** Link kontak juga ada di footer setiap halaman.

### 7.6 Pengelolaan Konten (untuk Anda)
- **F-20** Semua konten (seri, urutan, caption, layout, foto hero) diatur lewat **satu file data** (`content/portfolio.json` atau `.yaml`).
- **F-21** Menambah seri = buat folder `photos/<slug>/` berisi foto + tambahkan entri di file data.
- **F-22** Script build sederhana yang otomatis:
  - membuat versi foto **thumbnail (~600px)**, **medium (~1600px)**, dan **large (~2560px)** dalam format **WebP/AVIF** + fallback JPEG;
  - membaca lebar/tinggi foto supaya layout tidak "lompat" saat loading;
  - (opsional) menghapus metadata EXIF lokasi GPS demi privasi.
- **F-23** Deploy otomatis via **GitHub Actions** setiap kali push ke branch `main`.

## 8. Kebutuhan Non-Fungsional

| Kode | Kategori | Kebutuhan |
|---|---|---|
| NF-01 | Performa | LCP < 2,5 dtk di 4G; skor Lighthouse Mobile Performance ≥ 90 |
| NF-02 | Performa | Lazy-load semua foto di bawah layar pertama; `srcset`/`sizes` responsif; placeholder warna dominan atau blur |
| NF-03 | Ukuran | Halaman beranda (tanpa foto lazy) < 500 KB; JS total < 50 KB |
| NF-04 | Kompatibilitas | Berjalan baik di **in-app browser Instagram** (iOS & Android), Chrome, Safari, Firefox terbaru |
| NF-05 | Responsif | Breakpoint utama 360px, 768px, 1280px, 1920px |
| NF-06 | Aksesibilitas | Teks `alt` di setiap foto, kontras teks AA, navigasi keyboard di lightbox, `prefers-reduced-motion` dihormati |
| NF-07 | SEO & Sharing | Title & meta description per halaman; Open Graph image (preview bagus saat link dibagikan di WA/IG DM) |
| NF-08 | Proteksi ringan | Nonaktifkan klik kanan pada foto (opsional), watermark kecil opsional; resolusi publik maksimal 2560px |
| NF-09 | Biaya | Rp0 — GitHub Pages; tanpa backend |
| NF-10 | Perawatan | Tanpa dependensi berat; bisa dirawat sendiri |

## 9. Rekomendasi Teknis

| Aspek | Pilihan | Alasan |
|---|---|---|
| Framework | **Astro** (static site generator) | Output HTML statis murni, komponen `<Image>` bawaan untuk optimasi foto otomatis, JS minimal, cocok untuk GitHub Pages |
| Alternatif ringan | HTML + CSS + JS vanilla + script Node `sharp` | Jika ingin tanpa framework sama sekali |
| Styling | CSS biasa dengan CSS variables | Mudah ganti warna aksen/font |
| Lightbox | Tulis sendiri (ringan) atau *PhotoSwipe* | PhotoSwipe sudah mendukung swipe & zoom |
| Hosting | GitHub Pages + GitHub Actions | Gratis, deploy otomatis |
| Domain | `username.github.io` (default); custom domain opsional | — |
| Analitik (opsional) | GoatCounter / Cloudflare Web Analytics | Gratis, tanpa cookie banner |

### Catatan penting soal repo GitHub
- Ukuran repo GitHub sebaiknya **< 1 GB**, dan file > 100 MB ditolak. **Jangan commit foto RAW / full-res asli.** Simpan master foto di luar repo; yang di-commit hanya hasil ekspor (mis. JPEG kualitas 85, sisi panjang ≤ 3000px).
- Estimasi: 150 foto × ~1,5 MB = ~225 MB → aman.

### Contoh struktur folder
```
projek photograph/
├─ content/
│  └─ portfolio.json        ← data seri, urutan, caption, layout
├─ photos/
│  ├─ landscape/
│  ├─ street/
│  └─ portrait/
├─ src/                     ← komponen & halaman
├─ public/                  ← favicon, og-image
└─ .github/workflows/deploy.yml
```

### Contoh skema data
```json
{
  "site": {
    "name": "NAMA ANDA",
    "tagline": "Moments of Life 2023–2026",
    "accent": "#F2C230",
    "hero": "photos/landscape/milkyway-01.jpg",
    "instagram": "https://instagram.com/username",
    "email": "email@contoh.com"
  },
  "series": [
    {
      "slug": "landscape",
      "title": "Landscape",
      "year": "2025",
      "location": "Bromo, Jawa Timur",
      "description": "Cerita singkat tentang seri ini.",
      "cover": "milkyway-01.jpg",
      "blocks": [
        { "layout": "full",  "photos": ["milkyway-01.jpg"] },
        { "layout": "trio",  "photos": ["a.jpg", "b.jpg", "c.jpg"] },
        { "layout": "split", "photos": ["d.jpg"], "text": "Catatan dari lokasi..." }
      ]
    }
  ]
}
```

## 10. Alur Pengguna Utama

1. Pengguna melihat bio IG → tap link.
2. In-app browser membuka **Cover** → langsung melihat foto hero dan judul.
3. Scroll → **Daftar Isi** bernomor → tap seri "02 Street".
4. Scroll seri dalam layout editorial → tap foto → **Lightbox** → swipe beberapa foto.
5. Di akhir seri → "Seri berikutnya" atau tombol **Hubungi via IG/Email**.

## 11. Rencana Rilis

| Fase | Isi | Selesai jika |
|---|---|---|
| **M0 — Persiapan** | Kurasi foto (≥ 3 seri, 8–20 foto/seri), tulis judul, deskripsi, bio | Folder foto & teks siap |
| **M1 — MVP** | Cover, Daftar Isi, halaman seri (layout `full`/`pair`/`grid` + auto), lightbox, About, deploy GitHub Pages | Link bisa dipasang di bio IG |
| **M2 — Editorial** | Layout `trio`/`split`, Selected Works, animasi halus saat scroll, OG image per seri | Tampilan menyerupai referensi |
| **M3 — Poles** | Analitik, custom domain, deep-link foto, hapus EXIF GPS otomatis, optimasi Lighthouse | Lighthouse ≥ 90 semua kategori |

## 12. Kriteria Penerimaan MVP

- [ ] Link `https://<username>.github.io/...` bisa dibuka dari bio IG di Android dan iPhone tanpa error.
- [ ] Foto hero tampil < 2,5 dtk di koneksi 4G.
- [ ] Minimal 3 seri tampil di Daftar Isi dan bisa dibuka.
- [ ] Lightbox bisa di-swipe dan ditutup di HP.
- [ ] Menambah seri baru hanya perlu menambahkan folder foto + entri di file data, lalu push.
- [ ] Tombol IG & email berfungsi.
- [ ] Tidak ada foto berukuran > 3 MB yang terkirim ke pengunjung.

## 13. Risiko & Mitigasi

| Risiko | Mitigasi |
|---|---|
| Foto berat → loading lambat di HP | Resize & konversi WebP/AVIF otomatis, lazy-load, `srcset` |
| Repo membengkak | Hanya commit hasil ekspor; batasi ukuran sisi panjang foto |
| Foto diambil / dipakai orang lain | Resolusi publik dibatasi, watermark opsional, cantumkan hak cipta di footer |
| Lokasi rumah bocor dari EXIF | Hapus GPS EXIF saat build |
| In-app browser IG punya perilaku unik (tinggi viewport berubah) | Gunakan unit `dvh`, uji langsung dari aplikasi IG |

## 14. Pertanyaan Terbuka

1. **Nama yang ditampilkan** di cover dan judul situs? Nama asli atau nama brand?
2. **Kategori/seri** apa saja yang ingin ditampilkan di rilis pertama, dan kira-kira berapa foto per seri?
3. **Tema warna**: monokrom gelap seperti referensi 1, bold berwarna seperti referensi 2, atau gabungan (dasar monokrom + aksen warna)?
4. **Bahasa** situs: Indonesia, Inggris, atau keduanya?
5. **Nama repo / URL**: `username.github.io` (URL paling pendek) atau `username.github.io/portfolio`?
6. Perlu **watermark** di foto atau tidak?
7. Kontak apa saja yang ingin dicantumkan (IG, email, WhatsApp)?
