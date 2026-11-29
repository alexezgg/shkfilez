# shkfilez + Admin (Vercel + Upstash Redis)

Struktur:
- `index.html`   : halaman publik (data diambil dari `/api/data`)
- `admin.html`   : dashboard admin (buka di `/admin`)
- `api/data.js`  : API (GET publik, POST khusus admin)
- `package.json`, `vercel.json`

## Cara deploy
1. Upload folder ini ke GitHub, lalu di Vercel: **Add New → Project → Import** repo tersebut.
   (Atau pakai Vercel CLI: `npm i -g vercel` lalu `vercel` di dalam folder ini.)
2. Di project Vercel buka tab **Storage → Create Database** → pilih **Upstash Redis**
   (Marketplace) → hubungkan ke project. Environment variable database otomatis terisi.
3. Buka **Settings → Environment Variables**, tambahkan:
   - `ADMIN_PASSWORD` = password admin yang kuat (centang Production, Preview, Development)
4. **Redeploy** (Deployments → titik tiga → Redeploy), supaya variabel baru terbaca.
5. Buka `https://domainmu.vercel.app/admin`, masuk dengan password tadi.

## Cara pakai admin
- Tab **Kategori**: tambah / edit / hapus kategori (ID dibuat otomatis dari nama).
- Tab **File**: tambah / edit / hapus file. Isi judul, kategori, info (mis. `APK · 1.2 GB`),
  URL thumbnail (opsional), dan link unduhan (`https://...`).
- Setiap perubahan langsung tersimpan dan langsung tampil di halaman publik.

## Catatan
- File unduhan jangan disimpan di Vercel; tempel link dari layanan lain
  (Google Drive, Mega, Cloudflare R2, dll).
- Thumbnail juga berupa URL gambar (`https://...`).
- Ganti link WhatsApp dan YouTube di footer `index.html` (cari `wa.me` dan `youtube.com`).
- Jangan bagikan `ADMIN_PASSWORD`. Kalau lupa/ingin ganti, ubah di Environment Variables lalu redeploy.
