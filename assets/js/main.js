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
document.querySelectorAll("[data-nav]").forEach((a) => {
  const href = (a.getAttribute("href") || "").toLowerCase();
  if (href === path) a.classList.add("active");
});

// Scroll reveal animations
const revealEls = document.querySelectorAll(".reveal");
const io = new IntersectionObserver(
  (entries) => {
    entries.forEach((entry) => {
      if (entry.isIntersecting) entry.target.classList.add("in");
    });
  },
  { threshold: 0.12 }
);
revealEls.forEach((el) => io.observe(el));

// Footer year
const yearEl = document.getElementById("year");
if (yearEl) yearEl.textContent = new Date().getFullYear();

// Helpers for mailto forms (static-site safe)
function enc(s) {
  return encodeURIComponent(String(s || "").trim());
}
function openMailto({ to, subject, body }) {
  const url = `mailto:${to}?subject=${enc(subject)}&body=${enc(body)}`;
  window.location.href = url;
}

// Contact form -> mailto
const contactForm = document.getElementById("contactForm");
const contactNote = document.getElementById("formNote");

if (contactForm) {
  contactForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(contactForm);

    const name = fd.get("name") || "";
    const email = fd.get("email") || "";
    const message = fd.get("message") || "";

    const subject = `UPEI Solar Car Team — Contact (${name || "No name"})`;
    const body =
`Name: ${name}
Email: ${email}

Message:
${message}

---
Sent from upeisolarcarteam.ca`;

    openMailto({
      to: "solarcarteam@upeisu.ca",
      subject,
      body
    });

    if (contactNote) contactNote.textContent = "Opening your email app to send this message…";
  });
}

// Sponsor form -> mailto
const sponsorForm = document.getElementById("sponsorForm");
const sponsorNote = document.getElementById("sponsorNote");

if (sponsorForm) {
  sponsorForm.addEventListener("submit", (e) => {
    e.preventDefault();
    const fd = new FormData(sponsorForm);

    const business = fd.get("business") || "";
    const amount = fd.get("amount") || "";
    const contactName = fd.get("contactName") || "";
    const contactEmail = fd.get("contactEmail") || "";
    const contactPhone = fd.get("contactPhone") || "";
    const notes = fd.get("notes") || "";

    const subject = `Sponsorship Interest — ${business || "Business"} (${amount || "Amount not specified"})`;
    const body =
`Business / Organization: ${business}
Proposed contribution: ${amount}

Primary Contact Name: ${contactName}
Email: ${contactEmail}
Phone: ${contactPhone}

Notes:
${notes}

---
Sent from upeisolarcarteam.ca`;

    openMailto({
      to: "solarcarteam@upeisu.ca",
      subject,
      body
    });

    if (sponsorNote) sponsorNote.textContent = "Opening your email app to send sponsorship details…";
  });
}
