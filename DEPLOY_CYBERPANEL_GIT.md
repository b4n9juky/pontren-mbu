# Deploy via GitHub + CyberPanel (Server `mbu.sch.id`)

Panduan deploy otomatis **Pondok Pesantren Mus'ab bin Umair** ke server CyberPanel.

- Repository: `https://github.com/b4n9juky/pontren-mbu`
- Domain produksi: `https://mbu.sch.id`
- Server: `103.146.202.74` (SSH port `2266`), user `mbusc8923`
- Home direktori: `/home/mbu.sch.id`
- Webroot: `/home/mbu.sch.id/public_html`

## Arsitektur

```
main branch   ──►  GitHub Actions  ──►  deploy branch (hasil build Hugo)
                                              │
                                              ▼
                                    Cron (tiap 2 menit)
                                    git fetch deploy + rsync
                                              │
                                              ▼
                                  /home/mbu.sch.id/public_html
                                              │
                                              ▼
                                     https://mbu.sch.id
```

- **`main`** berisi source code (konten, tema, workflow) — `public/` di-ignore.
- **`deploy`** adalah branch hasil build (HTML/CSS/JS/asset siap tayang), dibuat otomatis oleh GitHub Actions.
- **Cron** menarik branch `deploy` ke `public_html` lewat clone terpisah + `rsync` (webroot tetap bersih tanpa `.git`).

> **Webhook CyberPanel tidak dipakai.** Endpoint webhook CyberPanel (`/websites/<domain>/webhook`) mengembalikan **HTTP 500** (bug panel) dan tidak dapat diandalkan. Otomasi memakai **cron pull**. Jangan tambahkan webhook di GitHub.

## 1. GitHub Actions (build `main` → `deploy`)

Workflow ada di `.github/workflows/deploy.yml`. Setiap push ke `main`:

1. Install dependency & build Tailwind (`npm run build:css`).
2. Build Hugo (`hugo --gc --minify`).
3. Push hasil `public/` ke branch `deploy` via `peaceiris/actions-gh-pages`.

Opsional: set variabel `BASE_URL` di *Settings → Secrets and variables → Actions → Variables* (default `https://mbu.sch.id/`).

Cek hasil build di tab **Actions** GitHub; branch `deploy` harus bertambah commit `deploy: build <sha>`.

## 2. Clone Sumber Deploy di Server (sekali saja)

```bash
ssh mbusc8923@103.146.202.74 -p 2266

# clone branch deploy ke folder terpisah (bukan webroot)
git clone -b deploy https://github.com/b4n9juky/pontren-mbu.git ~/deploy-src
```

Repo bersifat **public** sehingga clone via HTTPS tidak butuh kredensial.

## 3. Script Deploy (`~/deploy-site.sh`)

Buat file `/home/mbu.sch.id/deploy-site.sh`:

```bash
#!/bin/bash
set -e
SRC="/home/mbu.sch.id/deploy-src"
DEST="/home/mbu.sch.id/public_html"

cd "$SRC"
git fetch origin deploy
git reset --hard origin/deploy

rsync -a --delete --exclude=.git --exclude=.well-known/ "$SRC/" "$DEST/"
```

```bash
chmod +x ~/deploy-site.sh
```

Penjelasan:
- `git reset --hard origin/deploy` menyamakan source dengan build terbaru.
- `rsync -a --delete` menyamakan isi `public_html` persis seperti branch `deploy` (file lama yang tak ada di build ikut terhapus).
- `--exclude=.git` dan `--exclude=.well-known/` melindungi folder git dan SSL.
- Webroot **tidak** berisi `.git` sehingga aman dan tidak tercampur source.

## 4. Cron Otomatis (tiap 2 menit)

```bash
crontab -e
```

Tambahkan:

```
*/2 * * * * /home/mbu.sch.id/deploy-site.sh >> /home/mbu.sch.id/deploy.log 2>&1
```

Verifikasi:

```bash
crontab -l
tail -f /home/mbu.sch.id/deploy.log
systemctl is-active cron
```

Alur akhir: `git push` ke `main` → Actions build → update branch `deploy` → cron menarik ke `public_html` (maks 2 menit).

## 5. Deploy Manual (fallback)

```bash
bash /home/mbu.sch.id/deploy-site.sh
```

Atau paksa ambil tepat sekarang:

```bash
cd ~/deploy-src && git fetch origin deploy && git reset --hard origin/deploy
rsync -a --delete --exclude=.git --exclude=.well-known/ ~/deploy-src/ ~/public_html/
```

## 6. SSL / Panel

- Panel CyberPanel: `https://103.146.202.74:8090` (aktifkan lewat `https://server.mbu.sch.id:8090` agar sertifikat valid).
- Sertifikat panel memakai `CN=server.mbu.sch.id` (Let's Encrypt). Saat mengakses panel pakai **domain** `server.mbu.sch.id`, bukan IP mentah (cert tidak cocok untuk IP).
- Situs produksi `mbu.sch.id` berada di belakang Cloudflare.

## 7. Verifikasi

```bash
curl -I https://mbu.sch.id/
curl -I https://mbu.sch.id/images/logo_pondok_web.png
curl -I https://mbu.sch.id/favicon.ico
```

Pastikan beranda, menu (Profil, Program, Berita, PSB, Kontak), tampilan mobile, tombol *Scroll to Top*, serta asset font/CSS termuat (HTTP 200) tanpa error konsol.

## Troubleshooting

| Masalah | Solusi |
|---|---|
| Halaman 404 setelah deploy | Pastikan branch `deploy` punya `index.html` di root; cek `baseURL`. |
| CSS tidak ter-update | Pastikan workflow menjalankan `npm run build:css` sebelum Hugo. |
| Webhook CyberPanel error 500 | Jangan pakai webhook; otomasi lewat cron `deploy-site.sh`. |
| `fatal: no upstream branch` | Jalankan `git -C ~/deploy-src reset --hard origin/deploy` (cron sudah melakukan ini). |
| `.htaccess` hilang | `.htaccess` ikut di branch `deploy` (dari `themes/musab-kutim/static/.htaccess`); `rsync` akan menyinkronkannya. |
| Perubahan tidak muncul | Cek `~/deploy.log`, pastikan cron aktif, dan branch `deploy` sudah ter-update di GitHub Actions. |
| Source code ikut ke webroot | Jangan clone `main` ke `public_html`; gunakan `deploy-src` + rsync (`deploy`). |
