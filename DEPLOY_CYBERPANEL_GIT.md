# Deploy via GitHub + CyberPanel Git Manager

Panduan deploy otomatis **Pondok Pesantren Mus'ab bin Umair** menggunakan repositori GitHub `b4n9juky/pontren-mbu` dan fitur **Git Manager** bawaan CyberPanel.

## Arsitektur

```
main branch   ──►  GitHub Actions  ──►  deploy branch (hasil build Hugo)
                                              │
                                              ▼
                                   CyberPanel Git Manager
                                   (clone/pull ke public_html)
                                              │
                                              ▼
                                     https://musabkutim.sch.id
```

- **`main`** berisi source code (konten, tema, workflow) — `public/` di-ignore.
- **`deploy`** adalah branch hasil build (HTML/CSS/JS/asset siap tayang), dibuat otomatis oleh GitHub Actions.
- **CyberPanel Git Manager** menarik branch `deploy` ke `public_html`.

## 1. Aktifkan Workflow (sekali saja)

Workflow tersedia di `.github/workflows/deploy.yml`. Commit dan push ke `main`:

```bash
git add .github/workflows/deploy.yml
git commit -m "ci: build Hugo and publish to deploy branch"
git push origin main
```

Setelah push selesai, cek tab **Actions** di GitHub. Workflow akan:
1. Install dependency & build Tailwind (`npm run build:css`).
2. Build Hugo (`hugo --gc --minify`).
3. Push hasil build ke branch `deploy`.

> Opsional: set **baseURL** custom di *Settings → Secrets and variables → Actions → Variables* dengan nama `BASE_URL` (contoh `https://musabkutim.sch.id/`). Jika tidak diisi, default memakai `https://musabkutim.sch.id/`.

## 2. Buat Website di CyberPanel

1. Login CyberPanel → **Websites → Create Website**.
2. Isi:
   - **Domain:** `musabkutim.sch.id`
   - **PHP:** 8.1 / 8.2
   - **SSL:** centang agar HTTPS otomatis
3. Klik **Create Website**.

## 3. Hubungkan Git Manager ke Branch `deploy`

1. Di CyberPanel buka **Websites → List Websites**, klik domain → **Manage**.
2. Pilih menu **Git** (atau **Git Manager** di sidebar).
3. Isi form:
   - **Repository URL:** `https://github.com/b4n9juky/pontren-mbu.git`
   - **Branch:** `deploy`
   - **Path:** `/home/musabkutim.sch.id/public_html`
4. Klik **Create / Clone**.

CyberPanel akan menarik isi branch `deploy` (file hasil build) ke `public_html`. Pastikan tidak ada file lama yang mengganggu (hapus `index.php`/`index.html` bawaan CyberPanel bila ada).

> Repository bersifat **public** sehingga tidak perlu kredensial. Jika dijadikan private, gunakan Personal Access Token pada format URL:
> `https://<USERNAME>:<TOKEN>@github.com/b4n9juky/pontren-mbu.git`

## 4. Update Otomatis (Webhook)

Setelah repo ter-clone:

1. Di halaman Git Manager, salin **Webhook URL** yang ditampilkan CyberPanel.
2. Buka repo GitHub → **Settings → Webhooks → Add webhook**.
3. Isi:
   - **Payload URL:** Webhook URL dari CyberPanel
   - **Content type:** `application/json`
   - **Which events:** *Just the push event*
4. Simpan.

Alur selanjutnya otomatis: `git push` ke `main` → Actions build → update `deploy` → GitHub memanggil webhook → CyberPanel `git pull` di `public_html`.

> Catatan: webhook push ke `deploy` juga diperlukan. Jika webhook hanya memantau `main`, tambahkan webhook kedua atau arahkan pull manual (langkah 5).

## 5. Pull Manual (fallback)

Bila webhook tidak tersedia:

1. Buka **Git Manager** di CyberPanel.
2. Klik tombol **Pull** pada repo yang sudah dibuat.

Atau lewat SSH:

```bash
cd /home/musabkutim.sch.id/public_html
git pull origin deploy
```

## 6. SSL / Let's Encrypt

1. Dashboard CyberPanel → **SSL → Manage SSL**.
2. Pilih domain `musabkutim.sch.id`.
3. Klik **Issue SSL** dan pastikan status sukses.

## 7. Verifikasi

1. Buka `https://musabkutim.sch.id`.
2. Cek: beranda, menu (Profil, Program, Berita, PSB, Kontak), tampilan mobile, dan tombol *Scroll to Top*.
3. Pastikan asset font/CSS termuat (HTTP 200) dan tidak ada error konsol.

## Troubleshooting

| Masalah | Solusi |
|---|---|
| Halaman 404 setelah pull | Pastikan branch `deploy` berisi `index.html` di root; cek `baseURL` sesuai domain. |
| CSS tidak ter-update | Pastikan workflow menjalankan `npm run build:css` sebelum Hugo. |
| Webhook tidak memicu pull | Cek firewall server mengizinkan akses GitHub; gunakan pull manual. |
| `.htaccess` hilang | Salin `.htaccess` dari `themes/musab-kutim/static/.htaccess` — pastikan ikut ter-build ke `public/`. |
| SSL gagal | Pastikan DNS A record domain sudah mengarah ke IP VPS sebelum issue SSL. |
