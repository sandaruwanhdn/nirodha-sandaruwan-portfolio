document.documentElement.classList.add("js");
const nav = document.getElementById("nav");
const menu = document.getElementById("menuBtn");
const desktop = window.matchMedia("(min-width: 1001px)");
function setMenu(open) {
  nav.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
  menu.setAttribute("aria-label", open ? "Close menu" : "Open menu");
  menu.querySelector("span:last-child").textContent = open ? "Close" : "Menu";
}
menu.addEventListener("click", () => setMenu(!nav.classList.contains("open")));
nav.querySelectorAll("a").forEach(a => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("keydown", e => {
  if (e.key === "Escape" && nav.classList.contains("open")) { setMenu(false); menu.focus(); }
});
document.addEventListener("click", e => {
  if (nav.classList.contains("open") && !nav.contains(e.target) && !menu.contains(e.target)) setMenu(false);
});
desktop.addEventListener("change", e => { if (e.matches) setMenu(false); });

const filters = document.getElementById("projectFilters");
const cards = Array.from(document.querySelectorAll("#projectGrid .project-card"));
const buttons = Array.from(filters.querySelectorAll("button[data-filter]"));
filters.hidden = false;
function filterProjects(name) {
  let count = 0;
  cards.forEach(card => {
    const visible = name === "all" || card.dataset.category.split(" ").includes(name);
    card.hidden = !visible;
    if (visible) count++;
  });
  buttons.forEach(button => button.setAttribute("aria-pressed", String(button.dataset.filter === name)));
  document.getElementById("projectCount").textContent = count + (count === 1 ? " project" : " projects");
}
buttons.forEach(button => button.addEventListener("click", () => filterProjects(button.dataset.filter)));

const sections = Array.from(document.querySelectorAll("main section[id]"));
const navLinks = Array.from(nav.querySelectorAll('a[href^="#"]'));
let scheduled = false;
function updateSection() {
  scheduled = false;
  let active = "home";
  const offset = document.querySelector(".site-header").offsetHeight + 45;
  sections.forEach(section => {
    if (section.getBoundingClientRect().top <= offset) active = section.id;
  });
  if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 8) active = "contact";
  navLinks.forEach(link => {
    if (link.getAttribute("href") === "#" + active) link.setAttribute("aria-current", "location");
    else link.removeAttribute("aria-current");
  });
}
window.addEventListener("scroll", () => {
  if (!scheduled) { scheduled = true; requestAnimationFrame(updateSection); }
}, { passive: true });
window.addEventListener("resize", updateSection);
updateSection();
document.getElementById("year").textContent = new Date().getFullYear();
