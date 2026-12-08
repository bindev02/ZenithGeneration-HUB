/* =====================================================
   MEMBERS.JS  -  daftar anggota untuk halaman profil
   (secretary-male / secretary-female / member-male / member-female)

   CARA MENAMBAH ANGGOTA : salin SATU baris { name: ..., } lalu tempel di bawahnya
                           (jangan lupa koma di akhir baris, kecuali baris terakhir).
   CARA MENGHAPUS        : hapus barisnya.
   Kotak & tata letak menyesuaikan otomatis.

   Isi tiap anggota
     name   : nama
     kelas  : tulis "XII-A" saja (tampil "KELAS XII-A")
     bagian : nama bagian / divisi (kosongkan "" jika tidak ada)
     quote  : kata-kata / deskripsi singkat
     img    : (opsional) lokasi foto. Jika tidak diisi, foto diambil OTOMATIS dari
              pola "photo" di bawah sesuai urutan baris.

   FOTO OTOMATIS (urutan baris -> nama file)
     {nn} = nomor 2 digit (01, 02, ... 50)     {n} = nomor biasa (1, 2, ...)
     Contoh member male  : baris ke-1 -> assets/photos/members/male-01.jpg
                           baris ke-50 -> assets/photos/members/male-50.jpg
     Anggota ke-51? tambah barisnya, taruh foto bernama male-51.jpg. Selesai.
     Foto yang belum ada otomatis diganti placeholder.
   ===================================================== */
const MEMBERS = {

  /* ===== ZENITH MALE SECRETARY (4 orang) ===== */
  secretaryMale: {
    cols: 4,
    photo: "assets/photos/sec-male-{n}.jpg",
    items: [
      { name: "Yunus yus", kelas: "XII-A", bagian: "SEKRETARIS", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "Bane r15 racing ekstrem", kelas: "XII-A", bagian: "SEKRETARIS", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "Bintang aryasatya", kelas: "XII-A", bagian: "SEKRETARIS", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "EL Manuk", kelas: "XII-A", bagian: "SEKRETARIS", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." }
    ]
  },

  /* ===== ZENITH FEMALE SECRETARY (2 orang) ===== */
  secretaryFemale: {
    cols: 3,
    photo: "assets/photos/sec-female-{n}.jpg",
    items: [
      { name: "Air Got kuda", kelas: "XII-A", bagian: "SEKRETARIS", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "Sang mahakarya mewing", kelas: "XII-A", bagian: "SEKRETARIS", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." }
    ]
  },

  /* ===== MALE MEMBER (50 orang) ===== */
  male: {
    cols: 4,
    photo: "assets/photos/members/male-{nn}.jpg",
    items: [
      { name: "NAMA ANGGOTA 01", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 02", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 03", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 04", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 05", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 06", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 07", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 08", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 09", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 10", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 11", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 12", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 13", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 14", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 15", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 16", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 17", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 18", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 19", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 20", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 21", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 22", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 23", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 24", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 25", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 26", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 27", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 28", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 29", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 30", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 31", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 32", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 33", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 34", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 35", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 36", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 37", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 38", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 39", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 40", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 41", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 42", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 43", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 44", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 45", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 46", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 47", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 48", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 49", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 50", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." }
    ]
  },

  /* ===== FEMALE MEMBER (50 orang) ===== */
  female: {
    cols: 4,
    photo: "assets/photos/members/female-{nn}.jpg",
    items: [
      { name: "NAMA ANGGOTA 01", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 02", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 03", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 04", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 05", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 06", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 07", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 08", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 09", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 10", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 11", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 12", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 13", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 14", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 15", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 16", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 17", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 18", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 19", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 20", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 21", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 22", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 23", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 24", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 25", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 26", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 27", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 28", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 29", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 30", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 31", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 32", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 33", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 34", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 35", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 36", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 37", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 38", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 39", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 40", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 41", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 42", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 43", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 44", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 45", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 46", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 47", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 48", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 49", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." },
      { name: "NAMA ANGGOTA 50", kelas: "XII-A", bagian: "NAMA BAGIAN", quote: "Tuliskan kata-kata atau deskripsi singkat di sini." }
    ]
  }
};
