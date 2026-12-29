// WAJIB DIISI: nomor WhatsApp dengan kode negara, angka saja. Contoh: "6738123456"
const WHATSAPP = "";

const $ = (s) => document.querySelector(s);
const bnd = (n) => "BND " + Math.round(n).toLocaleString("en-US");

/* Papan jadwal contoh (semua nama dan angka fiktif).
   Sesi: [jam mulai, durasi jam, layanan, harga, status] */
const KADAR_CONTOH = 0.3;
const CAWANGAN = {
  Gadong: [
    ["Aminah", [[10, 2, "Urut badan", 60, "selesai"], [13, 1, "Refleksologi", 30, "berjalan"], [15, 2, "Urut badan", 60, ""]]],
    ["Rosnah", [[11, 1, "Refleksologi", 30, "selesai"], [13, 2, "Urut batu panas", 75, "berjalan"], [16, 1, "Urut kaki", 25, ""]]],
    ["Hafiz", [[10, 1, "Urut kaki", 25, "selesai"], [12, 2, "Urut badan", 60, "berjalan"], [15, 1, "Refleksologi", 30, ""]]],
    ["Zul", [[11, 2, "Urut badan", 60, "selesai"], [14, 2, "Urut badan", 60, ""]]],
  ],
  Kiulap: [
    ["Salmah", [[10, 1, "Urut kaki", 25, "selesai"], [12, 2, "Urut badan", 60, "berjalan"], [16, 2, "Urut batu panas", 75, ""]]],
    ["Nadia", [[11, 2, "Urut badan", 60, "selesai"], [14, 1, "Refleksologi", 30, ""]]],
    ["Farid", [[13, 1, "Refleksologi", 30, "berjalan"], [15, 2, "Urut badan", 60, ""]]],
  ],
  Tutong: [
    ["Halimah", [[10, 2, "Urut badan", 60, "selesai"], [14, 2, "Urut badan", 60, ""]]],
    ["Liza", [[12, 2, "Urut batu panas", 75, "berjalan"], [15, 1, "Urut kaki", 25, ""]]],
    ["Azmi", [[11, 1, "Refleksologi", 30, "selesai"], [13, 1, "Urut kaki", 25, "berjalan"], [16, 2, "Urut badan", 60, ""]]],
  ],
};

function paparCawangan(nama) {
  const staf = CAWANGAN[nama];
  const jam = Array.from({ length: 8 }, (_, i) => `<span style="grid-column:${i + 2}">${i + 10}:00</span>`).join("");
  $("#papan .grid").innerHTML = `<div class="row hours">${jam}</div>` + staf.map(([orang, sesi]) =>
    `<div class="row"><b>${orang}</b>${sesi.map(([mula, tempoh, servis, , status]) =>
      `<span class="slot ${status}" style="grid-column:${mula - 8} / span ${tempoh}">${servis}</span>`).join("")}</div>`).join("");

  const semua = staf.flatMap(([, sesi]) => sesi);
  const jualan = semua.reduce((n, s) => n + s[3], 0);
  $("#papan .totals").innerHTML = [
    ["Tempahan hari ini", semua.length],
    ["Nilai tempahan", bnd(jualan)],
    ["Komisen terapis", bnd(jualan * KADAR_CONTOH)],
  ].map(([k, v]) => `<div><dt>${k}</dt><dd>${v}</dd></div>`).join("");
  document.querySelectorAll(".tabs button").forEach((b) => b.setAttribute("aria-pressed", b.textContent === nama));
}
Object.keys(CAWANGAN).forEach((nama) => {
  const b = document.createElement("button");
  b.type = "button";
  b.textContent = nama;
  b.addEventListener("click", () => paparCawangan(nama));
  $(".tabs").append(b);
});
paparCawangan("Gadong");

/* Kalkulator komisi */
function kira() {
  const [t, s, h, k] = ["terapis", "sesi", "hargaSesi", "kadar"].map((id) => Number($("#" + id).value));
  $("#o-terapis").textContent = t;
  $("#o-sesi").textContent = s;
  $("#o-harga").textContent = bnd(h);
  $("#o-kadar").textContent = k + "%";
  const satu = (s * h * k) / 100;
  $("#r-satu").textContent = bnd(satu);
  $("#r-semua").textContent = bnd(satu * t);
  $("#r-baki").textContent = bnd(s * h * t - satu * t);
}
$("#kira").addEventListener("input", kira);
$("#kira").addEventListener("submit", (e) => e.preventDefault());
kira();

/* Paket yang dipilih ikut masuk ke pesan WhatsApp */
document.querySelectorAll("[data-pakej]").forEach((a) => a.addEventListener("click", () => {
  $("#borang").elements.pakej.value = a.dataset.pakej;
  $(".picked").textContent = "Pakej dipilih: " + a.dataset.pakej;
  $(".picked").hidden = false;
}));

$("#borang").addEventListener("submit", (e) => {
  e.preventDefault();
  if (!WHATSAPP) {
    $(".form-msg").textContent = "Nombor WhatsApp belum ditetapkan. Sila cuba lagi nanti.";
    console.warn("Isi WHATSAPP di assets/script.js");
    return;
  }
  const d = new FormData(e.target);
  const pesan = `Salam, saya ${d.get("nama")} dari ${d.get("spa")} (${d.get("cawangan")} cawangan). Saya mahu demo RawatPro.`
    + (d.get("pakej") ? ` Pakej: ${d.get("pakej")}.` : "");
  location.href = `https://wa.me/${WHATSAPP}?text=${encodeURIComponent(pesan)}`;
});

$("#tahun").textContent = new Date().getFullYear();
