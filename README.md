# Planner Kegiatan Harian (React + Vite)

Aplikasi manajemen daftar kegiatan harian berbasis web yang dibangun menggunakan **React** dan **Vite** untuk memenuhi tugas mata kuliah **Pengembangan Aplikasi Web (Pertemuan 7)**.

- **Nama:** FERDINAN MAHRUS
- **NIM:** 1247050064
- **Live Demo:** [https://planner-kegiatan-app.vercel.app/]
- **Website Pribadi:** [https://ferdinanmahrus.vercel.app/tugas-7/]

---

## ✨ Fitur Utama

1. **Perencanaan Malam untuk Esok Hari:** Memisahkan jadwal antara **Hari Ini** dan **Rencana Besok**, sehingga pengguna dapat mencatat agenda esok hari sejak malam sebelumnya.
2. **Reset Harian Otomatis & Manual:** Secara otomatis membersihkan kegiatan hari sebelumnya dan memindahkan daftar **Rencana Besok** menjadi **Jadwal Hari Ini** saat tanggal berganti (tersedia juga tombol **Reset Hari Baru** secara manual).
3. **Sub-List Detail & Deteksi Tautan:** Setiap kegiatan memiliki rincian sub-tugas ke bawah yang dapat disembunyikan/ditampilkan, dicoret per baris (otomatis menandai kegiatan utama selesai jika seluruh sub-tugas selesai), serta mendeteksi link (`http://` / `https://`) agar dapat langsung diklik.
4. **Pengurutan Waktu & Filter Real-Time:** Daftar kegiatan otomatis diurutkan berdasarkan jam pelaksanaan, dilengkapi fitur pencarian kata kunci dan filter status (_Semua_, _Belum Selesai_, _Sudah Selesai_).
5. **Penyimpanan Lokal (`localStorage`):** Seluruh data kegiatan tersimpan secara persisten di browser pengguna.

---

## 🧩 Struktur Komponen React

Aplikasi dipecah menjadi 5 komponen modular di dalam direktori `src/components/`:

- **`Navbar.jsx`** — Menampilkan tanggal aktif, judul aplikasi, identitas mahasiswa, ringkasan progres selesai, dan tombol reset harian.
- **`ActivityForm.jsx`** — Formulir input kegiatan baru (judul, target hari, kategori, jam, serta rincian detail per baris).
- **`FilterBar.jsx`** — Navigasi tab _Jadwal Hari Ini_ vs _Rencana Besok_, kolom pencarian _real-time_, dan filter status.
- **`ActivityList.jsx`** — Merender daftar kegiatan menggunakan `.map()` serta menampilkan pesan kosong (_conditional rendering_) jika belum ada data.
- **`ActivityItem.jsx`** — Komponen kartu _reusable_ untuk setiap item kegiatan beserta jam di pojok kanan, kontrol detail, dan aksi hapus.

---

## 🚀 Cara Menjalankan Secara Lokal

1. **Clone repositori ini:**

   ```bash
   git clone https://github.com/pikaxell/planner-kegiatan-app
   cd planner-kegiatan-app
   ```

2. **Install dependencies:**

   ```bash
   npm install
   ```

3. **Jalankan server pengembangan:**
   ```bash
   npm run dev
   ```
