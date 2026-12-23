# Daemostech Studio — Website

Situs statis **Daemostech Studio** (game design & development). Tanpa proses build — isi repo langsung siap di-serve.

- Live: **https://daemostech.web.id** (juga `www.daemostech.web.id`)
- Hosting: **Cloudflare Pages** — project `daemostech-studio` (Direct Upload)
- Repo: **https://github.com/NYXNYX-cyber/daemostech-studio**

## Struktur

```
index.html      halaman utama
studio.css      stylesheet
studio.js       interaksi halaman
lettering.js    animasi lettering
assets/         gambar, video, font, lisensi
  gameplay.mp4  gameplay-preview.mp4  gameplay.webp  (trailer sinematik Sebelum Hujan Usai)
  spark.mp4     spark-preview.mp4     spark.webp
  stasiun-arunika.webp  pematang-sawah.webp  perlintasan-rel.webp
  space-grotesk.woff2  space-grotesk-license.txt  icon.svg
```

`index.html` harus tetap di akar folder.

## Cara update

### A. Otomatis lewat GitHub Actions (disarankan)
1. Buka repo → **Settings → Secrets and variables → Actions → New repository secret**
2. Tambahkan dua secret:
   - `CLOUDFLARE_API_TOKEN` — API token Cloudflare (Account → Cloudflare Pages: **Edit**)
   - `CLOUDFLARE_ACCOUNT_ID` — `7d6431155ce0031acaf82d1ef250dba3`
3. Setelah itu: **setiap `git push` ke `main` otomatis deploy** lewat `.github/workflows/deploy.yml`.

### B. Manual dengan wrangler
```bash
export CLOUDFLARE_API_TOKEN=...
export CLOUDFLARE_ACCOUNT_ID=7d6431155ce0031acaf82d1ef250dba3
npx wrangler pages deploy . --project-name=daemostech-studio --branch=main
```

### C. Lewat dashboard
Dashboard Cloudflare → Workers & Pages → `daemostech-studio` → **Create deployment** → upload folder/zip.

## Catatan Domain & DNS
- Zone `daemostech.web.id` ada di Cloudflare (account `7d6431155ce0031acaf82d1ef250dba3`).
- DNS: `daemostech.web.id` dan `www` → **CNAME `daemostech-studio.pages.dev`** (proxied).
- HTTPS: sertifikat Let's Encrypt (dikelola otomatis oleh Cloudflare Pages).

## Gameplay "Sebelum Hujan Usai"
Video pembuka tanpa suara (7 detik); showreel 12 detik memakai musik studio. Semua video & gambar poster ada di `assets/`.

## Spark Studio

Preview kiri bawah membuka showreel Spark Studio berdurasi 33,6 detik. Video lengkap dimuat saat dipilih. Lihat [catatan aset](ART.md) untuk detail kedua video.
