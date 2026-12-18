"use strict";
/* ===== Projets ===== */
const projectsGrid = document.querySelector(".projects__grid");
function createProjectCard(project) {
  const card = document.createElement("article");
  card.className = "card";
  const title = document.createElement("h3");
  title.className = "card__title";
  title.textContent = project.name;
  const description = document.createElement("p");
  description.className = "card__text";
  description.textContent = project.description || "Pas de description disponible.";
  const tags = document.createElement("ul");
  tags.className = "card__tags";
  project.tags.forEach((tag) => {
    const item = document.createElement("li");
    item.className = "card__tag";
    item.textContent = tag;
    tags.append(item);
  });
  const link = document.createElement("a");
  link.className = "card__link";
  link.href = project.url;
  link.target = "_blank";
  link.rel = "noopener";
  link.textContent = "Voir sur GitHub →";
  card.append(title, description, tags, link);
  return card;
}
async function loadProjects() {
  if (!projectsGrid) return;
  try {
    const response = await fetch("data/projects.json");
    if (!response.ok) throw new Error(`HTTP ${response.status}`);
    const projects = await response.json();
    projectsGrid.replaceChildren(...projects.map(createProjectCard));
  } catch (error) {
    projectsGrid.textContent = "Impossible de charger les projets.";
    console.error(error);
  }
}
loadProjects();

/* ===== Formulaire de contact ===== */
const contactForm = document.querySelector(".contact__form");
const contactStatus = document.querySelector(".contact__status");
if (contactForm && contactStatus) {
  contactForm.addEventListener("submit", (event) => {
    event.preventDefault();
    contactStatus.textContent = "Merci ! (démo : aucun message n’est réellement envoyé)";
    contactForm.reset();
  });
}
/* ===== Année du footer ===== */
const footerYear = document.querySelector(".footer__year");
if (footerYear) footerYear.textContent = String(new Date().getFullYear());

/* ===== Menu mobile ===== */
const navToggle = document.querySelector(".nav__toggle");
const navMenu = document.querySelector(".nav__menu");
if (navToggle && navMenu) {
  navToggle.addEventListener("click", () => {
    const isOpen = navMenu.classList.toggle("nav__menu--open");
    navToggle.setAttribute("aria-expanded", String(isOpen));
  });
  navMenu.querySelectorAll("a").forEach((link) => {
    link.addEventListener("click", () => {
      navMenu.classList.remove("nav__menu--open");
      navToggle.setAttribute("aria-expanded", "false");
    });
  });
}

/* ===== Thème clair / sombre ===== */
const THEME_KEY = "theme";
const themeToggle = document.querySelector(".theme-toggle");
function applyTheme(theme) {
  document.documentElement.dataset.theme = theme;
  if (!themeToggle) return;
  const isLight = theme === "light";
  themeToggle.textContent = isLight ? "🌙" : "☀️";
  themeToggle.setAttribute(
    "aria-label",
    isLight ? "Activer le thème sombre" : "Activer le thème clair",
  );
}
const savedTheme = localStorage.getItem(THEME_KEY);
const prefersLight = window.matchMedia("(prefers-color-scheme: light)").matches;
applyTheme(savedTheme || (prefersLight ? "light" : "dark"));
if (themeToggle) {
  themeToggle.addEventListener("click", () => {
    const nextTheme = document.documentElement.dataset.theme === "light" ? "dark" : "light";
    applyTheme(nextTheme);
    localStorage.setItem(THEME_KEY, nextTheme);
  });
}

/* ===== Apparition des sections ===== */
const revealElements = document.querySelectorAll(".reveal");
if ("IntersectionObserver" in window) {
  const observer = new IntersectionObserver(
    (entries) => {
      entries.forEach((entry) => {
        if (entry.isIntersecting) {
          entry.target.classList.add("reveal--visible");
          observer.unobserve(entry.target);
        }
      });
    },
    { threshold: 0.15 },
  );
  revealElements.forEach((element) => observer.observe(element));
} else {
  revealElements.forEach((element) => element.classList.add("reveal--visible"));
}
