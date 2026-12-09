/* Janur Digital — daftar paket & harga (ubah di sini saja) */
window.JD = {
  wa: "6285697224852",          // WA admin (format 62...)
  promo: 20000,                 // potongan promo pembukaan. Isi 0 untuk mematikan
  promoLabel: "Promo pembukaan",
  paket: [
    { id: "basic", nama: "Basic", harga: 79000, fitur: [
      "Desain tanpa foto", "Nama tamu di setiap undangan", "Peta lokasi & simpan ke kalender",
      "Hitung mundur", "Konfirmasi hadir via WhatsApp", "Amplop digital", "Pembuat link tamu", "Revisi 1x" ] },
    { id: "premium", nama: "Premium", harga: 129000, laris: true, fitur: [
      "Semua fitur Basic", "Foto sampul & foto mempelai", "Galeri hingga 10 foto",
      "Musik latar", "Revisi 3x" ] },
    { id: "eksklusif", nama: "Eksklusif", harga: 199000, fitur: [
      "Semua fitur Premium", "Video undangan 30 detik untuk status WA", "Galeri hingga 20 foto",
      "Revisi sampai acara selesai" ] }
  ],
  rupiah: n => "Rp" + n.toLocaleString("id-ID")
};
