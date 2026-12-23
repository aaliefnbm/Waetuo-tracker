# Waetuo — Hydration Tracker & Daily Water Companion

Aplikasi web pelacak hidrasi harian yang sudah siap di-deploy ke **GitHub Pages** dan dipasang di HP sebagai **PWA**.

## Cara Deploy ke GitHub Pages
1. Buat repositori baru di GitHub (misalnya `waetuo`).
2. Ekstrak seluruh isi file ZIP ini, lalu upload ke root repositori:
   - `index.html`
   - `manifest.json`
   - `sw.js`
   - folder `icons/` (`icon-192.png`, `icon-512.png`)
3. Buka **Settings → Pages** di repositori GitHub.
4. Pada **Source**, pilih **Deploy from a branch**, pilih branch `main` dan folder `/ (root)`, lalu klik **Save**.
5. Tunggu 1–2 menit, lalu buka link GitHub Pages yang muncul (`https://<username>.github.io/waetuo/`).

## Pasang di HP (PWA)
- **Android (Chrome):** buka link GitHub Pages → menu `⋮` → **Install app / Tambah ke layar utama**.
- **iPhone / iPad (Safari):** buka link GitHub Pages → tombol **Share** → **Add to Home Screen**.
