const nav = document.getElementById("nav");
const menu = document.getElementById("menuBtn");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.textContent = open ? "×" : "☰";
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => { if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); } });
window.matchMedia("(min-width: 901px)").addEventListener("change", e => { if (e.matches) setMenu(false); });
document.getElementById("year").textContent = new Date().getFullYear();
