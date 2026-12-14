# Matematika GASING Kelas 1 SD — SDN NGULING III

Aplikasi web edukasi matematika interaktif untuk siswa kelas 1 **SDN NGULING III** berbasis metode **GASING** (Gampang, Asyik, dan Menyenangkan) karya Prof. Yohanes Surya.

## Fitur Utama

- **12 Level Berurutan · Total 120 Bintang** (level berikutnya terbuka setelah menyelesaikan 10 jawaban benar):
  1. **Level 1**: Tebak Cepat Gambar Benda (1–10)
  2. **Level 2**: Penjumlahan di Bawah 10
  3. **Level 3**: Tebak Cepat Pasangan 10
  4. **Level 4**: Konsep Belasan (10 dan sekian)
  5. **Level 5**: Penjumlahan Belasan (Teknik Pasangan 10)
  6. **Level 6**: Pengurangan Dasar (Di Bawah 10)
  7. **Level 7**: Pengurangan Belasan (Teknik Pasangan 10)
  8. **Level 8**: Penjumlahan 2 Digit dari Kiri ke Kanan (Tanpa Menyimpan)
  9. **Level 9**: Pengurangan 2 Digit dari Kiri ke Kanan (Tanpa Meminjam)
  10. **Level 10**: Penjumlahan dengan Menyimpan (Teknik GASING / Pasangan 10)
  11. **Level 11**: Pengurangan dengan Meminjam (Membongkar Puluhan)
  12. **Level 12**: Tantangan Campuran & Cerita Sehari-hari GASING (Tuntas Kelas 1)
- **Konkret ke Abstrak**: Peraga Kotak 10, gambar benda/titik warna, ikat 10 stik, pemecahan/pembongkaran puluhan, nilai tempat puluhan biru dan satuan hijau, serta soal cerita kontekstual.
- **Ramah Anak**: Tombol angka besar, fitur **Bantuan Hitung** bertahap, serta efek suara lembut.
- **Penyimpanan Lokal**: Kemajuan belajar otomatis tersimpan di browser (`localStorage`), tanpa perlu login atau server database.

---

## Cara Mengirim ke GitHub

1. Unduh atau buka folder proyek ini di komputer Anda.
2. Buat repository baru di [GitHub](https://github.com/new) (misalnya: `matematika-gasing-kelas-1`).
3. Jalankan perintah berikut di terminal folder proyek:

```bash
git init
git add .
git commit -m "Aplikasi Matematika GASING Kelas 1 (12 Level)"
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
