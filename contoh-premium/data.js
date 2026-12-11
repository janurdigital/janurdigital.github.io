/* DATA UNDANGAN — contoh paket Premium (tema Jawa + foto, galeri, musik)
   Foto & musik: upload ke folder ini dengan nama persis seperti di bawah. */
window.DATA = {
  contoh: true,                 // true = tampil label "Contoh". Klien asli: false
  tema: "jawa",

  wanitaDulu: false,            // true = nama wanita ditulis duluan
  pria: {
    panggilan: "Bayu",
    lengkap: "Bayu Aji Saputra, S.H.",
    anak: "Putra pertama",
    ayah: "Bapak Sutrisno",
    ibu: "Ibu Purwanti",
    foto: "pria.jpg"
  },
  wanita: {
    panggilan: "Anin",
    lengkap: "Anindya Putri Maharani, S.Ked.",
    anak: "Putri kedua",
    ayah: "Bapak Slamet Riyadi",
    ibu: "Ibu Tri Wahyuni",
    foto: "wanita.jpg"
  },

  salam: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
  kutipan: {
    teks: "Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.",
    sumber: "QS. Ar-Rum: 21"
  },
  pembuka: "Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami. Merupakan suatu kehormatan apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",

  zona: "WIB",                  // WIB / WITA / WIT
  acara: [
    { nama: "Akad Nikah", tanggal: "2027-06-20", mulai: "08:00", selesai: "09:30",
      tempat: "Masjid Contoh", alamat: "Jl. Contoh No. 1, Tengaran, Kab. Semarang", maps: "" },
    { nama: "Resepsi", tanggal: "2027-06-20", mulai: "11:00", selesai: "",
      tempat: "Kediaman Mempelai Wanita", alamat: "Dsn. Contoh RT 01/02, Tengaran, Kab. Semarang", maps: "" }
  ],

  fotoSampul: "sampul.jpg",
  galeri: ["1.jpg", "2.jpg", "3.jpg", "4.jpg", "5.jpg", "6.jpg"],
  musik: "musik.mp3",           // musik bebas royalti

  rsvpWA: "6285697224852",      // WA penerima konfirmasi. Kosongkan "" = form disembunyikan

  amplop: [
    { bank: "Bank Contoh", nomor: "1234 5678 90", nama: "Bayu Aji Saputra" }
  ],
  alamatKado: "",

  penutup: "Atas kehadiran dan doa restunya, kami ucapkan terima kasih.",
  salamPenutup: "Wassalamu'alaikum Warahmatullahi Wabarakatuh"
};
