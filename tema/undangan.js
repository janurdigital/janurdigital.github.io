/* =========================================================
   Janur Digital Undangan — mesin undangan
   JANGAN diubah per klien. Data klien ada di data.js
   ========================================================= */
const BRAND = {
  nama: "Janur Digital Undangan",
  wa: "6285697224852"   // nomor WA pemesanan (format 62...)
};

(function () {
  const D = window.DATA;
  if (!D) { document.body.textContent = "data.js tidak ditemukan."; return; }

  // Tema: DATA.tema = "jawa" (bawaan) / "modern". File CSS diganti otomatis.
  if (D.tema && /^[a-z0-9-]+$/.test(D.tema)) {
    const css = document.querySelector('link[rel="stylesheet"][href*="tema/"]');
    if (css) css.href = css.href.replace(/[a-z0-9-]+\.css(\?.*)?$/, D.tema + ".css");
    document.documentElement.dataset.tema = D.tema;
  }

  const esc = s => String(s ?? "").replace(/[&<>"']/g, c =>
    ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c]));
  const ZONA = { WIB: ["+07:00", "Asia/Jakarta"], WITA: ["+08:00", "Asia/Makassar"], WIT: ["+09:00", "Asia/Jayapura"] };
  const zona = ZONA[D.zona] ? D.zona : "WIB";
  const iso = (tgl, jam) => `${tgl}T${jam || "00:00"}:00${ZONA[zona][0]}`;
  const hari = tgl => new Intl.DateTimeFormat("id-ID", {
    weekday: "long", day: "numeric", month: "long", year: "numeric", timeZone: ZONA[zona][1]
  }).format(new Date(iso(tgl, "12:00")));
  const jam = j => (j || "").replace(":", ".");
  const svg = {
    pin: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M12 22s7-6.2 7-12a7 7 0 1 0-14 0c0 5.8 7 12 7 12z"/><circle cx="12" cy="10" r="2.5"/></svg>',
    cal: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><rect x="3" y="5" width="18" height="16" rx="2"/><path d="M3 10h18M8 3v4M16 3v4"/></svg>',
    wa: '<svg width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M21 12a9 9 0 0 1-13.3 7.9L3 21l1.2-4.5A9 9 0 1 1 21 12z"/></svg>',
    note: '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" aria-hidden="true"><path d="M9 18V5l12-2v13"/><circle cx="6" cy="18" r="3"/><circle cx="18" cy="16" r="3"/></svg>'
  };
  const orn = '<svg class="ornament" viewBox="0 0 120 14" aria-hidden="true"><path d="M0 7h46M74 7h46" stroke="currentColor" stroke-width="1"/><path d="M60 1l6 6-6 6-6-6z" fill="none" stroke="currentColor"/><circle cx="60" cy="7" r="1.6" fill="currentColor"/></svg>';

  const [A, B] = D.wanitaDulu ? [D.wanita, D.pria] : [D.pria, D.wanita];
  const acara = D.acara || [];
  const pertama = acara[0];
  const judul = `${A.panggilan} & ${B.panggilan}`;
  document.title = `Undangan Pernikahan ${judul}`;
  const tglSampul = pertama ? pertama.tanggal.split("-").reverse().join(" · ") : "";

  // Nama tamu dari link: ...#Bapak-Budi  atau  ...?to=Bapak+Budi
  const tamu = () => {
    const q = new URLSearchParams(location.search).get("to");
    const h = decodeURIComponent((location.hash || "").slice(1)).replace(/-/g, " ").trim();
    return (q || h || "Tamu Undangan").trim();
  };

  const person = p => `
    <div class="person">
      ${p.foto ? `<img class="foto" src="${esc(p.foto)}" alt="${esc(p.panggilan)}" onerror="this.remove()">` : ""}
      <p class="script">${esc(p.panggilan)}</p>
      <p class="full">${esc(p.lengkap)}</p>
      <p class="parents">${esc(p.anak)} dari<br>${esc(p.ayah)} &amp; ${esc(p.ibu)}</p>
    </div>`;

  const mapsUrl = e => e.maps || ("https://www.google.com/maps/search/?api=1&query=" + encodeURIComponent(`${e.tempat}, ${e.alamat}`));
  const event = e => `
    <div class="event">
      <h3>${esc(e.nama)}</h3>
      <p class="day">${esc(hari(e.tanggal))}</p>
      <p class="time">${esc(jam(e.mulai))} – ${e.selesai ? esc(jam(e.selesai)) : "selesai"} ${zona}</p>
      <p class="place">${esc(e.tempat)}</p>
      <p class="addr">${esc(e.alamat)}</p>
      <div class="btns"><a class="btn" href="${esc(mapsUrl(e))}" target="_blank" rel="noopener">${svg.pin} Buka Google Maps</a></div>
    </div>`;

  // Link kalender (dari acara pertama sampai acara terakhir)
  let calUrl = "";
  if (pertama) {
    const akhir = acara[acara.length - 1];
    const f = d => new Date(d).toISOString().replace(/[-:]/g, "").replace(/\.\d{3}/, "");
    const end = akhir.selesai ? iso(akhir.tanggal, akhir.selesai)
      : new Date(new Date(iso(akhir.tanggal, akhir.mulai)).getTime() + 2 * 3600e3).toISOString();
    calUrl = "https://calendar.google.com/calendar/render?action=TEMPLATE" +
      "&text=" + encodeURIComponent("Pernikahan " + judul) +
      "&dates=" + f(iso(pertama.tanggal, pertama.mulai)) + "/" + f(end) +
      "&location=" + encodeURIComponent(`${pertama.tempat}, ${pertama.alamat}`);
  }

  const html = `
  ${D.contoh ? '<p class="sample">Contoh undangan — Janur Digital Undangan</p>' : ""}

  <section aria-label="Sampul">
    <p class="eyebrow">Undangan Pernikahan</p>
    <h1 class="script names">${esc(A.panggilan)} <span class="amp">&amp;</span> ${esc(B.panggilan)}</h1>
    <p class="date">${esc(tglSampul)}</p>
  </section>

  <section aria-label="Kedua mempelai">
    ${D.salam ? `<p class="eyebrow">${esc(D.salam)}</p>` : ""}
    ${orn}
    ${D.kutipan && D.kutipan.teks ? `<p class="quote">“${esc(D.kutipan.teks)}”</p><p class="src">${esc(D.kutipan.sumber)}</p>${orn}` : ""}
    <p class="quote">${esc(D.pembuka || "Merupakan suatu kehormatan apabila Bapak/Ibu/Saudara/i berkenan hadir dan memberikan doa restu.")}</p>
    <div class="couple">
      ${person(A)}
      <p class="and">dengan</p>
      ${person(B)}
    </div>
  </section>

  <section aria-label="Waktu dan tempat">
    <h2>Waktu &amp; Tempat</h2>
    <div class="events">${acara.map(event).join("")}</div>
    ${calUrl ? `<div class="btns"><a class="btn ghost" href="${esc(calUrl)}" target="_blank" rel="noopener">${svg.cal} Simpan ke Kalender</a></div>` : ""}
  </section>

  ${pertama ? `
  <section aria-label="Hitung mundur">
    <p class="eyebrow">Menuju hari bahagia</p>
    <div class="countdown">
      <div class="cd"><b id="cdD">0</b><small>Hari</small></div>
      <div class="cd"><b id="cdH">00</b><small>Jam</small></div>
      <div class="cd"><b id="cdM">00</b><small>Menit</small></div>
      <div class="cd"><b id="cdS">00</b><small>Detik</small></div>
    </div>
  </section>` : ""}

  ${(D.galeri || []).length ? `
  <section aria-label="Galeri">
    <h2>Galeri</h2>
    <div class="galeri">${D.galeri.map(g => `<img src="${esc(g)}" alt="" loading="lazy" onerror="const g=this.parentNode;this.remove();if(!g.children.length)g.closest('section').remove()">`).join("")}</div>
  </section>` : ""}

  ${D.rsvpWA ? `
  <section aria-label="Konfirmasi kehadiran">
    <h2>Konfirmasi Kehadiran</h2>
    <form id="rsvp" novalidate>
      <label>Nama <input id="rName" type="text" autocomplete="name" placeholder="Nama Anda"></label>
      <label>Kehadiran
        <select id="rAttend"><option>Insya Allah hadir</option><option>Hadir</option><option>Berhalangan hadir</option></select>
      </label>
      <label>Jumlah tamu
        <select id="rCount"><option>1 orang</option><option>2 orang</option><option>3 orang</option><option>4 orang</option></select>
      </label>
      <label>Ucapan &amp; doa <textarea id="rMsg" placeholder="Selamat menempuh hidup baru..."></textarea></label>
      <div class="btns"><a class="btn" id="waLink" href="#" target="_blank" rel="noopener">${svg.wa} Kirim via WhatsApp</a></div>
    </form>
  </section>` : ""}

  ${(D.amplop || []).length || D.alamatKado ? `
  <section aria-label="Amplop digital">
    <h2>Amplop Digital</h2>
    <p class="hint" style="margin-top:8px">Doa restu Anda adalah hadiah terindah. Bila ingin memberi tanda kasih, dapat melalui:</p>
    ${(D.amplop || []).map(a => `
      <div class="account">
        <p class="bank">${esc(a.bank)}</p>
        <p class="no">${esc(a.nomor)}</p>
        <p class="an">a.n. ${esc(a.nama)}</p>
        <div class="btns"><button class="btn ghost copy" type="button" data-no="${esc(String(a.nomor).replace(/\D/g, ""))}">Salin Nomor</button></div>
        <p class="toast" role="status"></p>
      </div>`).join("")}
    ${D.alamatKado ? `<div class="account"><p class="bank">Kirim Kado</p><p class="an">${esc(D.alamatKado)}</p></div>` : ""}
  </section>` : ""}

  <footer>
    <p class="hint">${esc(D.penutup || "Atas kehadiran dan doa restunya, kami ucapkan terima kasih.")}</p>
    ${D.salamPenutup ? `<p class="hint">${esc(D.salamPenutup)}</p>` : ""}
    <p class="script">${esc(judul)}</p>
    <small>Beserta keluarga besar kedua mempelai</small>
    <p class="brand">Undangan digital oleh <a href="https://wa.me/${BRAND.wa}?text=${encodeURIComponent("Halo " + BRAND.nama + ", saya mau pesan undangan digital")}" target="_blank" rel="noopener">${BRAND.nama}</a></p>
  </footer>`;

  // Layar pembuka
  const opening = document.createElement("div");
  opening.className = "opening";
  if (D.fotoSampul) {
    opening.style.setProperty("--sampul", `url("${new URL(D.fotoSampul, location.href).href}")`); // alamat penuh, bukan relatif ke folder tema
    opening.classList.add("has-photo");
  }
  opening.innerHTML = `
    <div class="inner">
      <p class="eyebrow">Undangan Pernikahan</p>
      <p class="script names">${esc(A.panggilan)} <span class="amp">&amp;</span> ${esc(B.panggilan)}</p>
      <p class="date">${esc(tglSampul)}</p>
      <div class="guest">
        <p class="to">Kepada Yth. Bapak/Ibu/Saudara/i</p>
        <p class="name" id="guestName">${esc(tamu())}</p>
        <p class="note">Mohon maaf bila ada kesalahan penulisan nama dan gelar</p>
      </div>
      <div class="btns"><button class="btn" type="button" id="openBtn">Buka Undangan</button></div>
    </div>`;

  const main = document.createElement("main");
  main.className = "wrap";
  main.innerHTML = html;
  document.body.append(opening, main);
  document.body.classList.add("locked");

  // Musik (opsional)
  let audio, musicBtn;
  if (D.musik) {
    audio = new Audio(D.musik);
    audio.loop = true;
    audio.onerror = () => { if (musicBtn) musicBtn.remove(); }; // file musik belum ada / rusak: tombol disembunyikan
    musicBtn = document.createElement("button");
    musicBtn.className = "music";
    musicBtn.type = "button";
    musicBtn.setAttribute("aria-label", "Putar/jeda musik");
    musicBtn.hidden = true;
    musicBtn.innerHTML = svg.note;
    musicBtn.onclick = () => audio.paused ? audio.play() : audio.pause();
    audio.onplay = () => musicBtn.classList.add("on");
    audio.onpause = () => musicBtn.classList.remove("on");
    document.body.append(musicBtn);
  }
  document.getElementById("openBtn").onclick = () => {
    opening.classList.add("gone");
    document.body.classList.remove("locked");
    if (audio) { musicBtn.hidden = false; audio.play().catch(() => {}); }
  };

  // Hitung mundur
  if (pertama) {
    const t = new Date(iso(pertama.tanggal, pertama.mulai)).getTime();
    const el = id => document.getElementById(id);
    const pad = n => String(n).padStart(2, "0");
    const tick = () => {
      const s = Math.max(0, Math.floor((t - Date.now()) / 1000));
      el("cdD").textContent = Math.floor(s / 86400);
      el("cdH").textContent = pad(Math.floor(s % 86400 / 3600));
      el("cdM").textContent = pad(Math.floor(s % 3600 / 60));
      el("cdS").textContent = pad(s % 60);
    };
    tick(); setInterval(tick, 1000);
  }

  // RSVP via WhatsApp
  if (D.rsvpWA) {
    const v = id => document.getElementById(id).value.trim();
    const wa = document.getElementById("waLink");
    const upd = () => {
      wa.href = "https://wa.me/" + D.rsvpWA + "?text=" + encodeURIComponent(
        `Konfirmasi kehadiran - Pernikahan ${judul}\nNama: ${v("rName") || "-"}\nKehadiran: ${v("rAttend")}\nJumlah: ${v("rCount")}\nUcapan: ${v("rMsg") || "-"}`);
    };
    ["rName", "rAttend", "rCount", "rMsg"].forEach(id => document.getElementById(id).addEventListener("input", upd));
    document.getElementById("rName").value = tamu() === "Tamu Undangan" ? "" : tamu();
    document.getElementById("rsvp").addEventListener("submit", e => e.preventDefault());
    upd();
  }

  // Salin nomor rekening
  document.querySelectorAll(".copy").forEach(b => b.addEventListener("click", async () => {
    const toast = b.closest(".account").querySelector(".toast");
    try { await navigator.clipboard.writeText(b.dataset.no); toast.textContent = "Nomor rekening tersalin."; }
    catch (e) { toast.textContent = "Tekan lama nomor di atas untuk menyalin."; }
  }));
})();
