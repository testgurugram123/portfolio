/* Site configuration: set these to personalise links */
const CONFIG = {
  githubProfileUrl: "https://github.com/testgurugram123",
  contactEmail: "anujk8499@gmail.com",
  // Optional public repository URLs by project title; leave empty to hide the link
  repos: {
    "MDM End-to-End Automation Framework": "",
    "Automation CI/CD Pipeline": "",
    "Library Management System": ""
  }
};

/* ---------- Mobile navigation ---------- */
function initMobileMenu() {
  const toggle = document.getElementById("menu-toggle");
  const menu = document.getElementById("nav-links");
  if (!toggle || !menu) return;

  const setOpen = (open) => {
    menu.classList.toggle("is-open", open);
    toggle.setAttribute("aria-expanded", String(open));
    toggle.setAttribute("aria-label", open ? "Close menu" : "Open menu");
    toggle.querySelector("i").className = open ? "fa-solid fa-xmark" : "fa-solid fa-bars";
  };

  toggle.addEventListener("click", () => setOpen(!menu.classList.contains("is-open")));
  menu.addEventListener("click", (e) => { if (e.target.closest("a")) setOpen(false); });
  document.addEventListener("keydown", (e) => {
    if (e.key === "Escape" && menu.classList.contains("is-open")) { setOpen(false); toggle.focus(); }
  });
  document.addEventListener("click", (e) => {
    if (menu.classList.contains("is-open") && !e.target.closest(".nav")) setOpen(false);
  });
  window.matchMedia("(min-width: 861px)").addEventListener("change", () => setOpen(false));
}

/* ---------- Header shadow + back-to-top ---------- */
function initScrollUi() {
  const header = document.getElementById("header");
  const topBtn = document.getElementById("back-to-top");
  const onScroll = () => {
    header.classList.toggle("is-scrolled", window.scrollY > 10);
    topBtn.classList.toggle("is-visible", window.scrollY > 600);
  };
  window.addEventListener("scroll", onScroll, { passive: true });
  onScroll();
  topBtn.addEventListener("click", () => window.scrollTo({ top: 0, behavior: "smooth" }));
}

/* ---------- Project filtering ---------- */
function initProjectFilter() {
  const buttons = document.querySelectorAll(".filter-btn");
  const projects = document.querySelectorAll("#projects-grid .project");
  const empty = document.getElementById("projects-empty");

  buttons.forEach((btn) => {
    btn.addEventListener("click", () => {
      const filter = btn.dataset.filter;
      buttons.forEach((b) => {
        const active = b === btn;
        b.classList.toggle("is-active", active);
        b.setAttribute("aria-pressed", String(active));
      });
      let visible = 0;
      projects.forEach((p) => {
        const match = filter === "all" || p.dataset.tags.split(" ").includes(filter);
        p.hidden = !match;
        if (match) { visible++; p.classList.add("is-visible"); }
      });
      empty.hidden = visible !== 0;
    });
  });
}

/* ---------- Configurable links ---------- */
function applyConfig() {
  document.querySelectorAll("[data-github-link]").forEach((a) => { a.href = CONFIG.githubProfileUrl; });
  document.querySelectorAll(".project").forEach((card) => {
    const title = card.querySelector("h3").firstChild.textContent.trim();
    const url = CONFIG.repos[title];
    const link = card.querySelector(".repo-link");
    if (url && link) { link.href = url; link.target = "_blank"; link.rel = "noopener noreferrer"; link.hidden = false; }
  });
  document.getElementById("year").textContent = new Date().getFullYear();
}

/* ---------- Contact form validation ---------- */
function initContactForm() {
  const form = document.getElementById("contact-form");
  const status = document.getElementById("form-status");
  if (!form) return;

  const rules = {
    name: (v) => v.length < 2 ? "Please enter your name (at least 2 characters)." : "",
    email: (v) => !/^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "Please enter a valid email address." : "",
    subject: (v) => v.length < 3 ? "Please enter a subject (at least 3 characters)." : "",
    message: (v) => v.length < 10 ? "Message should be at least 10 characters." : ""
  };

  function validateField(input) {
    const message = rules[input.name](input.value.trim());
    const field = input.closest(".field");
    field.classList.toggle("has-error", Boolean(message));
    field.querySelector(".error").textContent = message;
    input.setAttribute("aria-invalid", String(Boolean(message)));
    return !message;
  }

  const inputs = Array.from(form.querySelectorAll("input, textarea"));
  inputs.forEach((input) => {
    input.addEventListener("blur", () => validateField(input));
    input.addEventListener("input", () => { if (input.closest(".field").classList.contains("has-error")) validateField(input); });
  });

  form.addEventListener("submit", (e) => {
    e.preventDefault();
    status.textContent = "";
    const results = inputs.map(validateField);
    if (results.includes(false)) {
      inputs[results.indexOf(false)].focus();
      return;
    }
    // No backend: hand the validated message to the visitor's email client
    const data = new FormData(form);
    const body = `${data.get("message")}\n\n— ${data.get("name")} (${data.get("email")})`;
    window.location.href = `mailto:${CONFIG.contactEmail}?subject=${encodeURIComponent(data.get("subject"))}&body=${encodeURIComponent(body)}`;
    status.textContent = "Validated! Opening your email app to send the message.";
    form.reset();
  });
}

/* ---------- Hero rotating words ---------- */
function initRotator() {
  const el = document.getElementById("rotator");
  if (!el || window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;
  const words = ["APIs", "web apps", "mobile devices", "releases"];
  let i = 0;
  setInterval(() => {
    el.classList.add("is-out");
    setTimeout(() => {
      i = (i + 1) % words.length;
      el.textContent = words[i];
      el.classList.remove("is-out");
    }, 350);
  }, 2200);
}

document.addEventListener("DOMContentLoaded", () => {
  initRotator();
  initMobileMenu();
  initScrollUi();
  initProjectFilter();
  applyConfig();
  initContactForm();
});
