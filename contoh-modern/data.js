/* DATA UNDANGAN — contoh tema Modern Minimalis (paket Basic, gaya pembuka umum) */
window.DATA = {
  contoh: true,                 // true = tampil label "Contoh". Klien asli: false
  tema: "modern",               // "jawa" / "modern"

  wanitaDulu: false,            // true = nama wanita ditulis duluan
  pria: {
    panggilan: "Dimas",
    lengkap: "Dimas Pratama, S.Kom.",
    anak: "Putra pertama",
    ayah: "Bapak Haryanto",
    ibu: "Ibu Sulastri",
    foto: ""                    // contoh: "pria.jpg" (kosongkan kalau tidak ada)
  },
  wanita: {
    panggilan: "Laras",
    lengkap: "Laras Kinanti, S.E.",
    anak: "Putri bungsu",
    ayah: "Bapak Bambang Wiyono",
    ibu: "Ibu Endang Lestari",
    foto: ""
  },

  salam: "",
  kutipan: { teks: "", sumber: "" },
  pembuka: "Dengan penuh sukacita, kami bermaksud menyelenggarakan pernikahan putra-putri kami. Merupakan suatu kehormatan apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",

  zona: "WIB",                  // WIB / WITA / WIT
  acara: [
    { nama: "Akad Nikah", tanggal: "2027-05-16", mulai: "08:00", selesai: "09:30",
      tempat: "Gedung Contoh", alamat: "Jl. Contoh No. 1, Tengaran, Kab. Semarang", maps: "" },
    { nama: "Resepsi", tanggal: "2027-05-16", mulai: "11:00", selesai: "",
      tempat: "Kediaman Mempelai Wanita", alamat: "Dsn. Contoh RT 01/02, Tengaran, Kab. Semarang", maps: "" }
  ],

  fotoSampul: "",               // contoh: "sampul.jpg"
  galeri: [],                   // contoh: ["1.jpg", "2.jpg", "3.jpg", "4.jpg"]
  musik: "",                    // contoh: "musik.mp3" (pakai musik bebas royalti)

  rsvpWA: "6285697224852",      // WA penerima konfirmasi. Kosongkan "" = form disembunyikan

  amplop: [
    { bank: "Bank Contoh", nomor: "1234 5678 90", nama: "Dimas Pratama" }
  ],
  alamatKado: "",

  penutup: "Atas kehadiran dan doa restunya, kami ucapkan terima kasih.",
  salamPenutup: ""
};
