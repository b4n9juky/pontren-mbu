# PRD — Website Resmi Pondok Pesantren Mus'ab bin Umair (Kutai Timur)

## 1. Ringkasan Produk
- **Nama Proyek:** Portal Web Resmi Pondok Pesantren Mus'ab bin Umair
- **Lokasi Institusi:** Kabupaten Kutai Timur, Kalimantan Timur
- **Tujuan Utama:** Menyediakan pusat informasi digital yang modern, berwibawa, dan mudah diakses bagi calon wali santri, santri, alumni, dan masyarakat umum, sekaligus menjadi gerbang utama Pendaftaran Santri Baru (PSB).

## 2. Target Pengguna
1. **Calon Wali Santri:** Mencari informasi kurikulum, biaya/syarat PSB, fasilitas asrama, dan lokasi pondok di Kutai Timur.
2. **Masyarakat & Donatur:** Melihat profil pesantren, kegiatan dakwah/sosial, dan kanal donasi/wakaf.
3. **Santri & Alumni:** Mengakses berita terbaru, agenda akademik, dan pengumuman kelulusan.

## 3. Spesifikasi Fungsional & Halaman

### A. Global Components (Tampil di Semua Halaman)
1. **Transparent Sticky Header (`partials/header.html`):**
   - Posisi `fixed top-0 w-full z-50`.
   - Kondisi awal (di atas Hero): Transparan dengan teks kontras tinggi (`#EFECE3`) dan logo pesantren.
   - Kondisi *scrolled*: Latar `#EFECE3` (opasitas 95% + *blur*), teks berubah menjadi `#75553C`, border bawah tipis `#D6C8B5`.
   - Menu Navigasi: *Beranda, Profil, Program Pendidikan, Berita, Kontak*, serta tombol CTA menonjol **"Info PSB"** (`bg-[#AE8466] text-[#EFECE3]`).
   - Mobile Drawer: Menu *slide-down* atau *off-canvas* responsif untuk layar kecil.
2. **Tombol Scroll to Top (`partials/scroll-to-top.html`):**
   - Posisi `fixed bottom-6 right-6 z-40`.
   - Tersembunyi secara default (`opacity-0 pointer-events-none`), muncul mulus setelah pengguna menggulir `> 350px`.
   - Warna tombol: `#666E52` dengan ikon panah ke atas `#EFECE3`, efek hover `#75553C`.
3. **Footer (`partials/footer.html`):**
   - Latar gelap `#75553C` dengan teks `#EFECE3` dan aksen garis `#AE8466`.
   - Terdiri dari 4 kolom responsif: Identitas & Alamat Kutai Timur, Tautan Cepat, Program Unggulan, dan Kontak/Jam Operasional Sekretariat.

### B. Halaman Utama (`layouts/index.html`)
1. **Animated Hero Section (`partials/hero.html`):**
   - Tinggi penuh (`min-h-screen`), overlay gradasi hangat dari `#75553C/85` ke `#666E52/75`.
   - Animasi masuk berurutan (*staggered fade-up*): Badge lokasi (*Kutai Timur • Kalimantan Timur*), Judul Utama (*Membentuk Generasi Qur'ani, Berakhlak Mulia & Berwawasan Luas*), Sub-judul, dan 2 tombol CTA (*Daftar Santri Baru* & *Jelajahi Profil*).
   - Elemen dekoratif geometris islami halus yang melayang (*subtle floating animation*).
2. **Statistik Singkat (Floating Bar):**
   - Kartu tumpang tindih (*negative margin top*) di atas batas bawah Hero berlatar `#EFECE3` dengan border `#D6C8B5` menampilkan 4 metrik utama (Jumlah Santri, Tenaga Pengajar, Program Tahfidz, Ekstrakurikuler).
3. **Profil & Keunggulan Pendidikan:**
   - Layout 2 kolom (gambar dengan bingkai aksen `#D6C8B5` + narasi visi misi).
   - 3 Kartu Program Utama (*Tahfidzul Qur'an, Madrasah Tsanawiyah/Aliyah, Pembinaan Bahasa Arab & Inggris*) menggunakan latar `#D6C8B5/40` dan ikon beraksen `#666E52`.
4. **Parallax Section (`partials/parallax-quote.html`):**
   - Bagian pembatas penuh lebar dengan gambar latar pesantren/masjid, efek *parallax scroll*, dan overlay `#75553C/80`.
   - Menampilkan kutipan inspiratif atau hadits keutamaan menuntut ilmu dalam tipografi serif elegan (`#EFECE3`) dan garis aksen `#AE8466`.
5. **Berita & Agenda Terbaru:**
   - Mengambil 3 konten terbaru secara dinamis dari `content/berita/` menggunakan fungsi Hugo `where .Site.RegularPages "Section" "berita"`.
   - Kartu berita menampilkan gambar *thumbnail*, tanggal terbit, ringkasan, dan tautan *Baca Selengkapnya*.
6. **Banner Ajakan PSB (Call to Action):**
   - Kotak banner membulat (`rounded-2xl`) berlatar `#666E52` dengan pola geometris halus, mengajak pendaftaran santri baru menuju halaman `/psb/`.

### C. Halaman Pendukung (`_default/list.html` & `_default/single.html`)
- Memiliki *page header* kompak (tidak setinggi Hero utama, namun tetap mendukung *transparent header* di atasnya) agar navigasi konsisten di seluruh rute.
- Halaman artikel berita dilengkapi metadata penulis, tanggal, kategori, dan tombol berbagi.

## 4. Non-Functional Requirements
- **SEO & Metadata:** Tag OpenGraph, meta description dinamis per halaman, serta struktur heading semantik (`H1` hanya satu per halaman).
- **Aksesibilitas:** Kontras teks memenuhi rasio WCAG AA, seluruh tombol ikon memiliki atribut `aria-label` (misalnya `aria-label="Kembali ke atas"` pada tombol *Scroll to Top*).
- **Kecepatan Muat:** Skor Lighthouse Performance & Accessibility target `>= 90`.
