const BOOKING_URL = "https://app.mmyt.co/Xm2V/7932lgdt";
const DEFAULTS = {
  deluxeRate: 2000,
  luxuryRate: 3000,
  phone: "07070994574",
  about: "BP Place Hotel is located in Karmalichak, Patna. Enjoy a convenient location, comfortable room options and warm hospitality for your visit to the city.",
  address: "Property No. 1456403, Main Road, Bypass NH 30, Karmalichak, Patna, Bihar 800009. Near SBI Bank, Karmalichak.",
  checkIn: "12:00 PM",
  checkOut: "12:00 PM"
};
function getHotelSettings() {
  try { return { ...DEFAULTS, ...JSON.parse(localStorage.getItem("bpPlaceHotelPreview") || "{}") }; }
  catch { return { ...DEFAULTS }; }
}
function applyHotelSettings() {
  const s = getHotelSettings();
  const setText = (id, value) => { const el = document.getElementById(id); if (el) el.textContent = value; };
  setText("deluxe-rate", Number(s.deluxeRate).toLocaleString("en-IN"));
  setText("luxury-rate", Number(s.luxuryRate).toLocaleString("en-IN"));
  setText("hotel-about", s.about);
  setText("hotel-address", s.address);
  document.querySelectorAll("[data-hotel-phone]").forEach(el => {
    el.textContent = s.phone;
    if (el.tagName === "A") el.href = "tel:" + s.phone.replace(/[^0-9+]/g, "");
  });
}
const toggle = document.querySelector(".menu-toggle");
const nav = document.querySelector(".nav");
if (toggle && nav) {
  toggle.addEventListener("click", () => {
    const open = nav.classList.toggle("open");
    toggle.setAttribute("aria-expanded", String(open));
    toggle.textContent = open ? "×" : "☰";
  });
  nav.querySelectorAll("a").forEach(link => link.addEventListener("click", () => {
    nav.classList.remove("open"); toggle.setAttribute("aria-expanded", "false"); toggle.textContent = "☰";
  }));
}
const year = document.getElementById("year");
if (year) year.textContent = new Date().getFullYear();
applyHotelSettings();