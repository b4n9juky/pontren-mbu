# Dokumentasi Konten Website

Panduan singkat pengelolaan konten untuk website **Pondok Pesantren Mus'ab bin Umair, Kutai Timur**.

## 1. Struktur Konten

Semua konten ditulis dalam format Markdown di dalam folder `content/`:

```text
content/
├── _index.md
├── profil/_index.md
├── program/_index.md
├── psb/_index.md
└── berita/
    ├── _index.md
    └── nama-berita.md
```

## 2. Menulis Berita Baru

Buat file baru di `content/berita/` dengan nama file unik, misalnya `kegiatan-tahfidz.md`, lalu isi Front Matter dan konten:

```markdown
---
title: "Judul Berita"
date: 2026-12-07T10:00:00+08:00
author: "Humas Pesantren"
categories: ["Kegiatan"]
tags: ["tahfidz", "kegiatan"]
summary: "Ringkasan singkat berita untuk kartu dan SEO."
image: "images/foto-utama.jpg"
---

Paragraf pertama berita...

Paragraf kedua berita...
```

Keterangan Front Matter:

| Field      | Wajib | Keterangan                                            |
|------------|-------|-------------------------------------------------------|
| `title`    | Ya    | Judul berita.                                         |
| `date`     | Ya    | Tanggal terbit (format ISO 8601).                     |
| `author`   | Tidak | Nama penulis, default dari `hugo.toml`.               |
| `categories` | Tidak | Kategori berita, contoh `["Kegiatan"]`.             |
| `tags`     | Tidak | Tag berita.                                           |
| `summary`  | Tidak | Ringkasan untuk kartu berita dan meta description.    |
| `image`    | Tidak | Gambar utama/thumbnail berita.                        |

## 3. Menambahkan Galeri Foto di Dalam Berita

Galeri foto menggunakan **Shortcode `gallery`** sehingga posisinya **bisa diatur bebas** — di awal, di tengah antar-paragraf, atau di akhir artikel.

### a. Menyimpan gambar

Letakkan file gambar di folder `static/images/` agar dapat diakses dengan path `images/nama-file.jpg`.

### b. Memanggil shortcode

Sisipkan shortcode berikut pada posisi yang diinginkan di dalam file Markdown berita:

```markdown
{{< gallery images="images/foto-1.jpg, images/foto-2.jpg, images/foto-3.jpg" >}}
```

- Setiap path gambar dipisahkan dengan **koma**.
- Setiap gambar dapat diklik untuk membuka pratinjau ukuran penuh.
- Gambar dimuat secara *lazy loading* untuk performa.

### c. Mengatur jumlah kolom (opsional)

Secara default galeri memakai 3 kolom pada layar desktop. Ubah dengan parameter `cols`:

```markdown
{{< gallery images="images/foto-1.jpg, images/foto-2.jpg" cols="2" >}}
```

Nilai `cols` yang didukung: `2`, `3` (default), atau `4`.

### d. Contoh lengkap penempatan di tengah berita

```markdown
Paragraf pertama pembuka berita.

Paragraf kedua menjelaskan proses kegiatan.

{{< gallery images="images/kegiatan-1.jpg, images/kegiatan-2.jpg, images/kegiatan-3.jpg" >}}

Paragraf penutup atau kutipan narasumber.
```

> Catatan: Tanda kurung kurawal ganda `{{< ... >}}` adalah sintaks Shortcode Hugo dan **tidak boleh** diawali spasi tambahan di dalamnya.

## 4. Membangun & Verifikasi

Sebelum mengecek hasil, jalankan build untuk memastikan tidak ada error template:

```bash
hugo --gc --minify
```

Hasil build tersedia di folder `public/`.
