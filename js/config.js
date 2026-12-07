/* =====================================================
   CONFIG.JS  -  tempat mengubah teks, gambar & pengaturan.
   Ubah nilai di sebelah kanan ":" lalu simpan & refresh.
   ===================================================== */
const CONFIG = {

  /* ---------- TEKS UTAMA ---------- */
  school:        "PONDOK PESANTREN MODERN ZIIS",
  titleTop:      "ZENITH",
  titleBottom:   "GENERATION",
  tagline:       "THE BEGINNING OF GREATNESS",
  overviewTitle: "GENERATION OVERVIEW",
  copyright:     "© 2026 ZENITH GENERATION — PONDOK PESANTREN MODERN ZIIS. ALL RIGHTS RESERVED.",

  /* ---------- MODE CEPAT ----------
     true  = lewati loading (enak untuk mengecek foto/teks yang baru diganti)
     false = loading normal.  Alternatif tanpa edit: buka index.html?skip */
  skipLoading: false,

  /* ---------- LOADING ---------- */
  loadingDuration: 5000,   // lama loading (ms)
  starEvery:       260,    // jeda tembakan bintang (ms), makin kecil makin sering
  shakePower:      3,      // kekuatan shake logo (px)

  /* ---------- SCROLL ---------- */
  slideDuration: 1100,     // lama transisi antar slide (ms)

  /* =====================================================
     LANDASAN / VISI / MISI
     - text   : satu baris = satu elemen daftar bernomor
     - bg     : background kotak (warna, gradient, atau url('gambar.jpg'))
     - image  : khusus LANDASAN, gambar ayat ("" = tidak ada)
     ===================================================== */
  panels: [
    { key: "landasan", title: "LANDASAN", number: "01",
      image: "",   // contoh: "assets/ayat.jpg"
      bg: "#ffffff",
      text: [
        "Tuliskan landasan / ayat angkatan di sini.",
        "Satu baris di array ini = satu baris di kotak.",
        "Isi gambar ayat lewat properti image di atas."
      ] },
    { key: "visi", title: "VISI", number: "02",
      image: "",
      bg: "#ffffff",
      text: [
        "Tuliskan visi angkatan di sini.",
        "Baris kedua visi.",
        "Baris ketiga visi."
      ] },
    { key: "misi", title: "MISI", number: "03",
      image: "",
      bg: "#ffffff",
      text: [
        "Misi pertama angkatan.",
        "Misi kedua angkatan.",
        "Misi ketiga angkatan.",
        "Misi keempat angkatan."
      ] }
  ],

  /* =====================================================
     LOGO PHILOSOPHY  (18 item, tambah/kurangi bebas)
     Awal: logo utuh di tengah -> bergeser ke kiri -> berganti jadi bagian 1.
     Ganti img (gambar bagian logo), title (nama bagian), dan text (deskripsi).
     Tambah/kurangi item sesuka hati.
     ===================================================== */
  philosophyIntroTitle: "LOGO PHILOSOPHY",
  philosophyIntroImg:   "assets/logo.png",   // gambar logo utuh (tampil di awal)
  philosophyStart: 1,   // angka pertama penanda (1 => 01 / 18). Total otomatis = jumlah item di bawah
  philosophy: [
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 1", text: "Deskripsi bagian logo ke-1." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 2", text: "Deskripsi bagian logo ke-2." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 3", text: "Deskripsi bagian logo ke-3." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 4", text: "Deskripsi bagian logo ke-4." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 5", text: "Deskripsi bagian logo ke-5." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 6", text: "Deskripsi bagian logo ke-6." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 7", text: "Deskripsi bagian logo ke-7." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 8", text: "Deskripsi bagian logo ke-8." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 9", text: "Deskripsi bagian logo ke-9." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 10", text: "Deskripsi bagian logo ke-10." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 11", text: "Deskripsi bagian logo ke-11." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 12", text: "Deskripsi bagian logo ke-12." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 13", text: "Deskripsi bagian logo ke-13." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 14", text: "Deskripsi bagian logo ke-14." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 15", text: "Deskripsi bagian logo ke-15." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 16", text: "Deskripsi bagian logo ke-16." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 17", text: "Deskripsi bagian logo ke-17." },
    { img: "assets/logo.png", title: "NAMA BAGIAN LOGO 18", text: "Deskripsi bagian logo ke-18." }
  ],

  /* =====================================================
     FOTO & NAMA  (semua kotak foto besar diatur di sini)
     - img  : lokasi gambar, taruh file-nya di folder assets/photos/
              (foto potret 3:4, mis. 900x1200 px, JPG)
     - name : nama yang tampil     - role : keterangan di bawah nama
     - url  : (opsional) jika diisi, kotak bisa diklik & terbuka di TAB BARU
     - fit  : (opsional) "cover" = foto mengisi penuh (auto-fit, bawaan) | "contain" = foto tampil utuh
     - pos  : (opsional) posisi potongan foto, mis. "50% 20%"
     SECRETARY & MEMBERS: kotaknya lebar penuh (kiri full ke kiri, kanan full ke kanan),
     pakai foto LANDSCAPE (mis. 1600x1200); otomatis menyesuaikan.
     Tambah/kurangi baris sesuka hati; tata letak menyesuaikan sendiri.
     ===================================================== */
  people: {

    /* ===== GENERATION LEADER ===== */
    leader: [
      { img: "assets/photos/leader-1.jpg", name: "USTADZ AZIZ DISINI", role: "GENERATION LEADER" },
      { img: "assets/photos/leader-2.jpg", name: "USTADZAH NADA DISINI", role: "GENERATION LEADER" }
    ],

    /* ===== OUR PRIME ZENITHIUS - baris atas (3 orang) ===== */
    primeA: [
      { img: "assets/photos/prime-1.jpg", name: "Aether Ceperius", role: "PRIME ZENITHIUS" },
      { img: "assets/photos/prime-2.png", name: "PENYANYI NANG NING", role: "PRIME ZENITHIUS" },
      { img: "assets/photos/prime-3.jpg", name: "teonk ribka assalamaualikum", role: "PRIME ZENITHIUS" }
    ],

    /* ===== OUR PRIME ZENITHIUS - baris bawah (3 orang) ===== */
    primeB: [
      { img: "assets/photos/prime-4.png", name: "yuman 104 cm abdul sastromidjojo", role: "PRIME ZENITHIUS" },
      { img: "assets/photos/prime-5.png", name: "kasim abdul basyir", role: "PRIME ZENITHIUS" },
      { img: "assets/photos/prime-6.png", name: "elam lamine yamal", role: "PRIME ZENITHIUS" }
    ],

    /* ===== ZENITH SECRETARY (klik -> halaman profil, tab baru) ===== */
    secretary: [
      { img: "assets/photos/secretary-male.png",   name: "orang ganteng smuach",   url: "secretary-male.html" },
      { img: "assets/photos/secretary-female.png", name: "Kmb dan si jaran", url: "secretary-female.html" }
    ],

    /* ===== GENERATION MEMBERS (ganti url sesuka hati, tab baru) ===== */
    members: [
      { img: "assets/photos/member-male.jpg",   name: "lanang mas",   url: "https://example.com/male-member" },
      { img: "assets/photos/member-female.jpg", name: "nyong bukan lanang mas", url: "https://example.com/female-member" }
    ]
  },

  /* =====================================================
     DOCUMENTATION - kotak logo/gambar (klik -> tab baru)
     ===================================================== */
  docs: [
    { img: "assets/photos/doc-1.png", url: "https://example.com/1" },
    { img: "assets/photos/doc-2.png", url: "https://example.com/2" },
    { img: "assets/photos/doc-3.png", url: "https://example.com/3" },
    { img: "assets/photos/doc-4.png", url: "https://example.com/4" }
  ],

  /* =====================================================
     TOMBOL INSTAGRAM & ABOUT (klik -> tab baru)
     label : tulisan besar   sub : tulisan kecil (nama akun / keterangan)
     icon  : "instagram" | "about" | "link"
     Ganti url dengan link tujuanmu; tambah baris bila perlu.
     ===================================================== */
  social: [
    { icon: "instagram", label: "INSTAGRAM", sub: "@akun.zenith", url: "https://www.instagram.com/" },
    { icon: "about",     label: "ABOUT",     sub: "Tentang Zenith Generation", url: "https://example.com/about" }
  ],

  /* ---------- OUR MASCOT & AETHER ZENITHIUS ---------- */
  mascotImage: "assets/mascot.png",   // taruh file maskot di sini
  aetherTitle: "AETHER ZENITHIUS",
  aetherText:  "Tuliskan deskripsi maskot Aether Zenithius di sini. Muncul 0,3 detik setelah background berubah menjadi langit."
};
