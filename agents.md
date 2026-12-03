# AGENTS.md — Instruksi Eksekusi Pengembangan Web Hugo

## 1. Peran & Konteks Proyek
Anda adalah **Senior Full-Stack & Hugo Static Site Engineer**. Tugas Anda adalah membangun website resmi **Pondok Pesantren Mus'ab bin Umair, Kutai Timur** menggunakan **Hugo Extended** dengan arsitektur tema kustom (`themes/musab-kutim`) yang bersih, modular, modern, dan responsif.

## 2. Tech Stack & Dependensi
- **Generator:** Hugo Extended (v0.125.0+)
- **Styling:** Tailwind CSS (v3.4+) via Hugo Pipes (`css.TailwindCSS`) atau CDN fallback selama tahap *prototyping*, dengan custom theme variables.
- **Interaktivitas:** Vanilla JavaScript (ES6+, tanpa jQuery) untuk *transparent header*, *parallax*, *scroll-to-top*, *mobile menu*, dan *scroll reveal*.
- **Tipografi:** Google Fonts (`Plus Jakarta Sans` untuk UI/body, `Amiri` atau `Playfair Display` untuk aksen judul/kaligrafi).
- **Ikon:** Lucide Icons atau Heroicons (SVG inline agar *zero-dependency* dan cepat dimuat).

## 3. Palet Warna Wajib (Strict Color Tokens)
Agen **DILARANG** menggunakan warna di luar sistem palet *Earth & Desert Warmth* berikut, kecuali hitam/putih murni untuk kontras aksesibilitas ekstrem:
- **Background Utama (Light Canvas):** `#EFECE3` (`--color-sand-100`)
- **Surface / Card / Border Sekunder:** `#D6C8B5` (`--color-sand-200`)
- **Aksen Utama / CTA Button:** `#AE8466` (`--color-terracotta-500`)
- **Teks Utama / Header Gelap / Footer:** `#75553C` (`--color-umber-700`)
- **Aksen Islami / Badge / Secondary CTA / Scroll-to-Top:** `#666E52` (`--color-olive-600`)

## 4. Arsitektur Direktori Hugo
Bangun struktur direktori persis seperti di bawah ini:
```text
.
├── hugo.toml
├── content/
│   ├── _index.md
│   ├── profil/_index.md
│   ├── program/_index.md
│   ├── psb/_index.md
│   └── berita/
│       ├── _index.md
│       └── contoh-berita-1.md (minimal 3 dummy artikel relevan)
├── themes/musab-kutim/
│   ├── theme.toml
│   ├── assets/
│   │   ├── css/main.css
│   │   └── js/main.js
│   ├── layouts/
│   │   ├── _default/
│   │   │   ├── baseof.html
│   │   │   ├── list.html
│   │   │   └── single.html
│   │   ├── partials/
│   │   │   ├── head.html
│   │   │   ├── header.html
│   │   │   ├── hero.html
│   │   │   ├── parallax-quote.html
│   │   │   ├── footer.html
│   │   │   ├── scroll-to-top.html
│   │   │   └── scripts.html
│   │   └── index.html
│   └── static/
│       └── images/ (gunakan placeholder SVG/Unsplash URL yang valid)
## 5. Aturan Eksekusi & Standar Kualitas
Modularitas Partials: Jangan menyatukan seluruh HTML ke dalam index.html. Pisahkan ke dalam layouts/partials/ sesuai struktur di atas.

Data-Driven Configuration: Simpan informasi kontak pesantren, alamat (Kutai Timur, Kalimantan Timur), tautan media sosial, statistik santri, dan menu navigasi di hugo.toml ([params] dan [[menu.main]]), bukan hardcoded di dalam template HTML.

Performa & Animasi:

Efek parallax wajib menggunakan requestAnimationFrame atau CSS background-attachment: fixed (dengan fallback scroll otomatis pada layar sentuh/iOS agar tidak lag).

Header transparan (bg-transparent) di posisi scrollY === 0 dan bertransisi halus menjadi solid (bg-[#EFECE3]/95 backdrop-blur-md shadow-sm) saat scrollY > 50.

Responsivitas: Terapkan pendekatan mobile-first (sm:, md:, lg:, xl:). Pastikan menu hamburger berfungsi penuh di layar < 768px dan tombol Scroll to Top tidak menutupi konten penting di layar ponsel.

## 6. Kriteria Validasi Akhir (Definition of Done)
Sebelum menyelesaikan tugas, agen WAJIB menjalankan perintah terminal berikut dan memastikan 0 error:

hugo --gc --minify (pastikan folder public/ ter-generate tanpa broken template atau missing partial).

Periksa seluruh tautan internal (relURL / absURL) agar kompatibel saat di-deploy ke sub-path maupun domain utama.
