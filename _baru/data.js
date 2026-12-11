/* DATA UNDANGAN KLIEN — isi bagian di antara tanda kutip "..."
   Aturan: jangan hapus tanda kutip, koma, atau kurung. Kolom yang tidak dipakai biarkan "" (kosong). */
window.DATA = {
  contoh: false,
  tema: "jawa",                 // "jawa" / "modern"

  wanitaDulu: false,            // true = nama wanita ditulis duluan
  pria: {
    panggilan: "",
    lengkap: "",
    anak: "Putra pertama",
    ayah: "Bapak ",
    ibu: "Ibu ",
    foto: ""
  },
  wanita: {
    panggilan: "",
    lengkap: "",
    anak: "Putri pertama",
    ayah: "Bapak ",
    ibu: "Ibu ",
    foto: ""
  },

  salam: "Assalamu'alaikum Warahmatullahi Wabarakatuh",
  kutipan: {
    teks: "Dan di antara tanda-tanda kebesaran-Nya ialah Dia menciptakan pasangan-pasangan untukmu dari jenismu sendiri, agar kamu cenderung dan merasa tenteram kepadanya, dan Dia menjadikan di antaramu rasa kasih dan sayang.",
    sumber: "QS. Ar-Rum: 21"
  },
  pembuka: "Dengan memohon rahmat dan ridho Allah SWT, kami bermaksud menyelenggarakan pernikahan putra-putri kami. Merupakan suatu kehormatan apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.",

  zona: "WIB",
  acara: [
    // tanggal: TAHUN-BULAN-TANGGAL, jam: JJ:MM. Hari dihitung otomatis.
    { nama: "Akad Nikah", tanggal: "2027-01-01", mulai: "08:00", selesai: "09:00",
      tempat: "", alamat: "", maps: "" },
    { nama: "Resepsi", tanggal: "2027-01-01", mulai: "11:00", selesai: "",
      tempat: "", alamat: "", maps: "" }
  ],

  fotoSampul: "",
  galeri: [],
  musik: "",

  rsvpWA: "",                   // WA keluarga penerima konfirmasi, format 62...

  amplop: [
    { bank: "", nomor: "", nama: "" }
  ],
  alamatKado: "",

  penutup: "Atas kehadiran dan doa restunya, kami ucapkan terima kasih.",
  salamPenutup: "Wassalamu'alaikum Warahmatullahi Wabarakatuh"
};
