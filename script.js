const reveals = document.querySelectorAll(".reveal");
const nav = document.querySelector(".nav");
const navLinks = document.querySelectorAll(".nav nav a");
const sections = document.querySelectorAll("main section[id]");
const menuButton = document.querySelector(".menu-button");
const menu = document.querySelector(".nav nav");
const modal = document.querySelector(".trailer-modal");
const playButton = document.querySelector(".play-button");
const closeButton = document.querySelector(".modal-close");

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach((entry) => {
    if (entry.isIntersecting) {
      entry.target.classList.add("visible");
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.14 });

reveals.forEach((item) => revealObserver.observe(item));

window.addEventListener("load", () => {
  document.querySelectorAll(".hero .reveal").forEach((item) => item.classList.add("visible"));
});

window.addEventListener("scroll", () => {
  nav.classList.toggle("fixed", window.scrollY > 80);

  let current = "";
  sections.forEach((section) => {
    if (window.scrollY >= section.offsetTop - 180) current = section.id;
  });
  navLinks.forEach((link) => {
    link.classList.toggle("active", link.getAttribute("href") === `#${current}`);
  });
}, { passive: true });

menuButton.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  menuButton.setAttribute("aria-expanded", String(open));
});

navLinks.forEach((link) => link.addEventListener("click", () => {
  menu.classList.remove("open");
  menuButton.setAttribute("aria-expanded", "false");
}));

playButton.addEventListener("click", () => {
  modal.classList.add("open");
  modal.setAttribute("aria-hidden", "false");
  closeButton.focus();
});

closeButton.addEventListener("click", closeModal);
modal.addEventListener("click", (event) => {
  if (event.target === modal) closeModal();
});

document.addEventListener("keydown", (event) => {
  if (event.key === "Escape" && modal.classList.contains("open")) closeModal();
});

function closeModal() {
  modal.classList.remove("open");
  modal.setAttribute("aria-hidden", "true");
  playButton.focus();
}
