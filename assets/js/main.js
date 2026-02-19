// Mobile menu
const menuBtn = document.getElementById("menuBtn");
const mobilePanel = document.getElementById("mobilePanel");

function setMenu(open) {
  if (!menuBtn || !mobilePanel) return;
  menuBtn.setAttribute("aria-expanded", String(open));
  mobilePanel.hidden = !open;
}

if (menuBtn && mobilePanel) {
  menuBtn.addEventListener("click", () => {
    const isOpen = menuBtn.getAttribute("aria-expanded") === "true";
    setMenu(!isOpen);
  });

  document.querySelectorAll(".mobile-link").forEach((a) => {
    a.addEventListener("click", () => setMenu(false));
  });

  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape") setMenu(false);
  });
}

// Active nav link (based on current page)
const path = (location.pathname.split("/").pop() || "index.html").toLowerCase();
document.querySelectorAll('[data-nav]').forEach(a => {
  const href = (a.getAttribute("href") || "").toLowerCase();
  if (href === path) a.classList.add("active");
});

// Scroll reveal animations
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) entry.target.classList.add("in");
  });
}, { threshold: 0.12 });

revealEls.forEach(el => io.observe(el));

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Contact form (front-end only placeholder)
const form = document.getElementById("contactForm");
const note = document.getElementById("formNote");

if (form && note) {
  form.addEventListener("submit", (e) => {
    e.preventDefault();
    note.textContent = "Message captured. Next step: wire this to email (Formspree / Netlify Forms / backend).";
    form.reset();
  });
}
