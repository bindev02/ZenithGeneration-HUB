# Zenith Generation - Website Angkatan

Website statis (HTML + CSS + JS), tanpa instalasi apa pun. Buka `index.html` di browser.
Mau cek cepat tanpa loading? buka `index.html?skip` (atau ubah `skipLoading: true` di `js/config.js`).

## Struktur
```
index.html            halaman utama
secretary-male.html   profil sekretaris laki-laki
secretary-female.html profil sekretaris perempuan
member-male.html      daftar Male Member (50 orang)
member-female.html    daftar Female Member (50 orang)
js/members.js         DAFTAR ANGGOTA semua halaman profil (nama, kelas, bagian, kata-kata)
js/config.js          SEMUA teks, foto, nama, link ada di sini  <- file yang kamu edit
js/main.js            logika animasi (biasanya tidak perlu diubah)
css/style.css         tampilan, warna & font ada di bagian :root
assets/photos/        taruh foto di sini (lihat BACA-SAYA.txt)
assets/mascot.png     taruh gambar maskot di sini
```

## Mengganti foto, nama, dan link
1. Taruh foto di `assets/photos/` (potret 3:4, mis. 900x1200 px, JPG).
2. Buka `js/config.js`, cari bagian `people` lalu ubah `img`, `name`, `role`, `url`.
3. Cari `docs` untuk kotak dokumentasi dan `social` untuk tombol INSTAGRAM / ABOUT.
4. Semua link otomatis terbuka di tab baru.
5. Halaman profil (sekretaris & member): buka `js/members.js`. Untuk menambah anggota salin satu baris `{ name: ... }` dan tempel di bawahnya. Foto otomatis mengikuti urutan (mis. `assets/photos/members/male-51.jpg`).
6. Foto maskot: `assets/mascot.png` (tengah) dan `assets/mascot-2.png` (foto besar setelah bergeser).

## Upload ke GitHub (langkah demi langkah)
Cara mudah, tanpa terminal:
1. Buat repository baru di github.com (tombol **New**), misalnya `zenith-generation`.
2. Klik **uploading an existing file**, lalu drag SEMUA isi folder ini (bukan folder pembungkusnya).
3. Klik **Commit changes**.

Cara terminal:
```
git init
git add .
git commit -m "Website Zenith Generation"
git branch -M main
git remote add origin https://github.com/USERNAME/NAMA-REPO.git
git push -u origin main
```

## Menayangkan lewat GitHub Pages
Repository > **Settings** > **Pages** > Source: **Deploy from a branch** > Branch: `main`, folder `/ (root)` > **Save**.
Tunggu 1-2 menit; alamatnya `https://USERNAME.github.io/NAMA-REPO/`.

## Troubleshooting
- **Foto tidak muncul di GitHub Pages:** nama file harus sama persis, termasuk huruf besar/kecil (`Prime-1.JPG` tidak sama dengan `prime-1.jpg`).
- **Tampilan lama masih muncul setelah update:** tekan Ctrl+F5 (atau Cmd+Shift+R).
- **`git push` ditolak / minta login:** GitHub tidak menerima password biasa; pakai Personal Access Token atau GitHub Desktop.
- **Situs kosong / 404:** pastikan `index.html` ada di paling luar repository, bukan di dalam folder lagi.
- **Font berbeda dari desain:** taruh `Fashion-Regular.ttf` di `assets/fonts/`.
- **Maskot muncul kotak putus-putus:** file `assets/mascot.png` belum ada.
