# Rencana Pengembangan: Deploy Hugo via Rsync + SSH (Tanpa GitHub)

> Dokumen ini menyimpan **ide/rencana** untuk dipakai di masa depan. Belum
> diterapkan. Metode deploy yang sedang aktif saat ini didokumentasikan di
> `DEPLOY_CYBERPANEL_GIT.md` (GitHub Actions + cron pull). Dokumen ini adalah
> **alternatif** yang lebih sederhana: build di lokal lalu kirim langsung ke
> server via `rsync` over SSH.

## 1. Latar Belakang & Tujuan

Situs ini adalah situs statis Hugo. Hasil build (`public/`) hanya berisi
HTML/CSS/JS/gambar jadi, sehingga tidak perlu proses build di server. Pendekatan
`rsync` langsung memberi:

- Deploy instan tanpa menunggu antrean CI atau cron.
- Server cukup berperan sebagai web server (Nginx/CyberPanel), tanpa perlu
  instal Hugo/Node di server.
- Tidak ada ketergantungan pada GitHub Actions/webhook.

**Cocok dipakai jika:** pengelola tunggal, ingin kontrol penuh, dan ingin alur
paling ringan.

## 2. Alur Kerja

```text
Lokal (dev)                         Server
───────────                         ──────
tulis konten/tema
        │
hugo --gc --minify  →  public/
        │
rsync -avz --delete public/  ───►  webroot (public_html)
                                       │
                                       ▼
                                 https://mbu.sch.id
```

Langkah:

1. Build lokal: `hugo --gc --minify` (0 error wajib).
2. Sinkronkan folder `public/` ke webroot server via `rsync`.
3. Selesai — file langsung live.

## 3. Skrip Deploy (`deploy.sh`)

Skrip menggabungkan build + rsync agar cukup satu perintah.

```bash
#!/usr/bin/env bash
set -euo pipefail

# ==== Konfigurasi (samakan dengan DEPLOY_CYBERPANEL_GIT.md) ====
SSH_HOST="103.146.202.74"
SSH_PORT="2266"
SSH_USER="mbusc8923"
REMOTE_DIR="/home/mbu.sch.id/public_html"
BASE_URL="https://mbu.sch.id/"

# 1. Build
hugo --gc --minify --baseURL "$BASE_URL"

# 2. Sinkronisasi (hapus file lama yang tak ada di build)
#    --exclude melindungi .git dan folder SSL .well-known
rsync -avz --delete \
  --exclude='.git/' \
  --exclude='.well-known/' \
  -e "ssh -p ${SSH_PORT}" \
  public/ "${SSH_USER}@${SSH_HOST}:${REMOTE_DIR}/"

echo "Deploy selesai."
```

- `-a` arsip (pertahankan permission/waktu), `-v` verbose, `-z` kompresi.
- `--delete` = webroot persis sama dengan build (cegah file sampah).
- `--exclude` wajib agar `.git`/`.well-known` (SSL) di webroot tidak terhapus.

## 4. Prasyarat Server

- Akses SSH aktif (key disarankan, bukan password) pada port `2266`.
- Webroot `${REMOTE_DIR}` sudah menjadi document root domain.
- Nginx/CyberPanel melayani folder tersebut.
- Gunakan **SSH key**: `ssh-copy-id -p 2266 mbusc8923@103.146.202.74` lalu
  pastikan login tanpa password.

## 5. Strategi Aset Gambar (PENTING untuk situs berita)

Situs berita dengan banyak gambar **tidak boleh** menaruh semua gambar di
repositori Git (bloat, clone lambat, batas ukuran GitHub). Pisahkan:

| Jenis aset | Lokasi | Ikut Git? |
| :--- | :--- | :--- |
| Aset tema statis (logo, hero, ikon, favicon) — sedikit & jarang berubah | `themes/musab-kutim/static/images/` atau `static/images/` | Ya |
| Gambar berita/konten unggahan — banyak & sering berubah | Object storage / media server terpisah | **Tidak** |

### Opsi penyimpanan gambar konten

1. **Object storage S3-compatible** (Cloudflare R2, AWS S3, MinIO, dll.).
   - Markdown memakai URL absolut: `![alt](https://media.mbu.sch.id/berita/2026/xxx.jpg)`.
2. **Folder media terpisah di VPS** (di luar `public_html`), disajikan via
   subdomain, mis. `/var/www/media` → `https://media.mbu.sch.id`.
   - Karena `rsync --delete` menyasar `public_html`, folder media di luar itu
     aman dari penghapusan.

### Aturan

- `public/`, `resources/`, `node_modules/` tetap di `.gitignore` (sudah ada).
- Jangan commit upload gambar berita ke repo. Simpan di media storage.
- Gambar tema (dekoratif) tetap di repo karena kecil & statis.

## 6. Perbandingan: Rsync vs GitHub

| Aspek | Rsync langsung | GitHub (CI/CD) |
| :--- | :--- | :--- |
| Tempat build | Komputer lokal | Cloud (Actions) |
| Kecepatan publish | Instan (detik) | Menunggu runner + cron (menit) |
| Kolaborasi tim | Kurang ideal (build di perangkat masing-masing) | Sangat baik |
| Beban server | Minimal (hanya web server) | Sama |
| Ketergantungan pihak ketiga | Tidak ada | GitHub |
| Risiko | Webroot tertimpa jika `--delete` salah config | Terkelola |

## 7. Kapan Memilih Metode Ini

- Gunakan **rsync** bila: pengelola tunggal, ingin cepat & mandiri.
- Gunakan **GitHub (cron pull)** bila: banyak kontributor, butuh otomasi/history
  build terpusat. (Metode ini yang saat ini aktif.)

## 8. Checklist Sebelum Diterapkan

- [ ] SSH key sudah terpasang & login tanpa password berhasil.
- [ ] Path webroot di `deploy.sh` sesuai server.
- [ ] `--exclude='.well-known/'` ada (SSL aman).
- [ ] Uji `rsync` dengan `--dry-run` (tambahkan `-n`) sebelum deploy nyata.
- [ ] Strategi media storage untuk gambar berita sudah ditentukan.
- [ ] `hugo --gc --minify` lolos 0 error.

## 9. Contoh Uji Aman (Dry Run)

```bash
rsync -avzn --delete \
  --exclude='.git/' --exclude='.well-known/' \
  -e "ssh -p 2266" \
  public/ mbusc8923@103.146.202.74:/home/mbu.sch.id/public_html/
```

`-n` hanya menampilkan rencana, tidak mengubah apa pun di server.
