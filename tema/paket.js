/* Janur Digital — daftar paket, harga & tema (ubah di sini saja) */
window.JD = {
  wa: "6285697224852",          // WA admin (format 62...)

  // Promo pembukaan: potongan berlaku sampai tanggal promoSampai (WIB), lalu mati otomatis.
  promoNominal: 20000,          // isi 0 untuk mematikan
  promoSampai: "2026-12-31",    // TAHUN-BULAN-TANGGAL, hari terakhir promo

  tema: [
    { id: "jawa",   nama: "Jawa Klasik",      contoh: "contoh-jawa/" },
    { id: "modern", nama: "Modern Minimalis", contoh: "contoh-modern/" }
  ],

  paket: [
    { id: "basic", nama: "Basic", harga: 79000, fitur: [
      "Desain tanpa foto", "Nama tamu di setiap undangan", "Peta lokasi & simpan ke kalender",
      "Hitung mundur", "Konfirmasi hadir via WhatsApp", "Amplop digital", "Pembuat link tamu", "Revisi 1x" ] },
    { id: "premium", nama: "Premium", harga: 129000, rekomendasi: true, contoh: "contoh-premium/", fitur: [
      "Semua fitur Basic", "Foto sampul & foto mempelai", "Galeri hingga 10 foto",
      "Musik latar", "Revisi 3x" ] },
    { id: "eksklusif", nama: "Eksklusif", harga: 199000, fitur: [
      "Semua fitur Premium", "Video undangan 30 detik untuk status WA", "Galeri hingga 20 foto",
      "Revisi sampai acara selesai" ] }
  ],
  rupiah: n => "Rp" + n.toLocaleString("id-ID")
};

(function (J) {
  const akhir = new Date(J.promoSampai + "T23:59:59+07:00");
  const aktif = J.promoNominal > 0 && Date.now() <= akhir.getTime();
  J.promo = aktif ? J.promoNominal : 0;
  J.promoLabel = aktif ? "Promo pembukaan s.d. " + new Intl.DateTimeFormat("id-ID",
    { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Jakarta" }).format(akhir) : "";
})(window.JD);
