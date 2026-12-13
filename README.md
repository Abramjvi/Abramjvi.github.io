# Photography Portfolio

Website portofolio fotografi statis berbasis Astro.

## Pengembangan

```bash
npm install
npm run dev
```

## Konten

Semua identitas, seri, urutan, caption, dan layout diatur di `content/portfolio.json`.

Untuk menambah seri:

1. Tambahkan foto ke `photos/<slug>/`.
2. Tambahkan entri seri dan blok foto ke `content/portfolio.json`.
3. Jalankan `npm run optimize:photos` dan `npm run build`.
4. Push ke branch `main` untuk deploy otomatis melalui GitHub Pages.

## Optimasi Foto

Script `npm run optimize:photos` membuat versi 600px, 1600px, dan 2560px dalam WebP dan JPEG, serta menghapus metadata EXIF melalui Sharp.

Jangan commit RAW atau file master berukuran besar ke repository.

## Deploy

GitHub Actions melakukan build dan deploy otomatis saat ada push ke `main`.
