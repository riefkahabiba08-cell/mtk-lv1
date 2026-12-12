# Matematika GASING Kelas 1 SD

Aplikasi web edukasi matematika interaktif untuk anak kelas 1 SD berbasis metode **GASING** (Gampang, Asyik, dan Menyenangkan) karya Prof. Yohanes Surya.

## Fitur Utama

- **4 Level Berurutan** (level berikutnya terbuka setelah menyelesaikan 10 jawaban benar):
  1. **Level 1**: Tebak Cepat Gambar Benda (1–10)
  2. **Level 2**: Penjumlahan di Bawah 10
  3. **Level 3**: Tebak Cepat Pasangan 10
  4. **Level 4**: Konsep Belasan (10 dan sekian)
- **Konkret ke Abstrak**: Peraga Kotak 10, gambar benda, titik warna, balok gabungan, dan ikat 10 + satuan.
- **Ramah Anak**: Tombol angka besar, tombol **Bantuan Hitung**, serta efek suara lembut.
- **Penyimpanan Lokal**: Kemajuan belajar otomatis tersimpan di browser (`localStorage`), tanpa perlu login atau server database.

---

## Cara Mengirim ke GitHub

1. Unduh atau buka folder proyek ini di komputer Anda.
2. Buat repository baru di [GitHub](https://github.com/new) (misalnya: `matematika-gasing-kelas-1`).
3. Jalankan perintah berikut di terminal folder proyek:

```bash
git init
git add .
git commit -m "Aplikasi Matematika GASING Kelas 1"
git branch -M main
git remote add origin https://github.com/USERNAME_ANDA/matematika-gasing-kelas-1.git
git push -u origin main
```

---

## Cara Deploy ke Vercel

Aplikasi ini sudah dilengkapi `vercel.json` dan **tidak membutuhkan Environment Variable atau API Key apa pun**.

1. Buka [vercel.com](https://vercel.com) dan login menggunakan akun GitHub Anda.
2. Klik **Add New...** -> **Project**.
3. Pilih repository `matematika-gasing-kelas-1` lalu klik **Import**.
4. Pengaturan build otomatis terdeteksi:
   - **Framework Preset**: `Vite`
   - **Build Command**: `npm run build`
   - **Output Directory**: `dist`
5. Klik **Deploy** dan tunggu sekitar 1 menit hingga link aplikasi aktif siap dibagikan ke siswa.

---

## Menjalankan di Komputer Lokal

```bash
npm install
npm run dev
```

Untuk memeriksa hasil build produksi:

```bash
npm run build
npm run preview
```
