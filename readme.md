# Daemostech Studio — Cloudflare Pages

Berkas situs statis siap diunggah ke Cloudflare Pages. Isi website berada langsung di akar arsip, termasuk index.html, folder assets/, dan file JavaScript serta CSS. Tidak diperlukan proses build.

## Deploy

1. Buka dashboard Cloudflare dan pilih Workers & Pages.
2. Buat proyek Pages baru. Pilih Upload your static files (Direct Upload).
3. Unggah arsip ini atau ekstrak dulu, lalu unggah isi folder hasil ekstrak.
4. Pastikan index.html berada di akar berkas yang diunggah.
5. Deploy. Pages akan memberikan alamat *.pages.dev.
6. Jika situs perlu dilindungi melalui Cloudflare One, buka Zero Trust → Access → Applications, tambahkan aplikasi Self-hosted, dan pilih domain Pages tersebut. Atur kebijakan akses yang diinginkan di dashboard.

ZIP ini berisi output website dari dist/, dengan readme ini ditambahkan pada akar arsip. Source dan dokumentasi gambar ada di folder studio.

## Gameplay Sebelum Hujan Usai

Video pembuka tanpa suara berdurasi 7 detik. Showreel 12 detik memakai musik studio. Seluruh video dan gambar poster sudah termasuk dalam assets/. Remotion hanya diperlukan untuk menyunting video.
