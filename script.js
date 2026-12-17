/* ==========================================================
   SITE CONTENT: edit your details here.
   Loaded before main.js, which renders everything below.
   ========================================================== */
const CONFIG = {
  email: "Stanleynavarro1321122@gmail.com", // Used for the email links
  phone: "", // EDIT ME: e.g. "+63 912 345 6789". When empty, the two numbers below are shown.
  phoneFallback: [
    { number: "09944043262", carrier: "DITO" },
    { number: "09556827531", carrier: "TM" },
  ],
};

const SOCIALS = [
  {
    name: "Facebook",
    icon: "fa-brands fa-facebook-f",
    url: "https://www.facebook.com/navarro.navarro1321122",
    handle: "navarro.navarro1321122",
  },
  {
    name: "Gmail",
    svg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M2 6.5v11A1.5 1.5 0 0 0 3.5 19H6V9.9l6 4.5 6-4.5V19h2.5a1.5 1.5 0 0 0 1.5-1.5v-11c0-1.4-1.6-2.2-2.7-1.4L12 10.2 4.7 5.1C3.6 4.3 2 5.1 2 6.5z"/></svg>',
    url: "https://mail.google.com/mail/?view=cm&fs=1&to=" + encodeURIComponent(CONFIG.email),
  },
  {
    name: "Instagram",
    icon: "fa-brands fa-instagram",
    url: "https://www.instagram.com/stnlycrl/?hl=en",
    handle: "@stnlycrl",
  },
];

const EDUCATION = [
  {
    level: "College",
    school: "Opol Community College",
    logo: "assets/images/schools/opol-community-college.jpg",
  },
  {
    level: "Senior High School",
    school: "PHINMA Cagayan de Oro College",
    logo: "assets/images/schools/phinma-cdo-college.jpg",
  },
  {
    level: "High School",
    school: "Bulua National High School",
    logo: "assets/images/schools/bulua-national-high-school.jpg",
  },
  {
    level: "Elementary",
    school: "Bulua Central School",
    logo: "assets/images/schools/bulua-central-school.jpg",
  },
];

const SKILLS = [
  { name: "HTML", icon: "fa-brands fa-html5", desc: "Structuring web pages with clean, meaningful markup." },
  { name: "CSS", icon: "fa-brands fa-css3-alt", desc: "Styling layouts and making pages look good on any screen." },
  { name: "JavaScript", icon: "fa-brands fa-js", desc: "Adding interactions and behavior to websites." },
  { name: "Programming", icon: "fa-solid fa-terminal", desc: "Learning logic and problem solving through code." },
  { name: "Web Development", icon: "fa-solid fa-globe", desc: "Putting it all together to build working websites." },
  { name: "Graphic Design", icon: "fa-solid fa-pen-nib", desc: "Creating logos and visuals with a clean, consistent look." },
  { name: "Photo Editing", icon: "fa-solid fa-camera-retro", desc: "Retouching and color grading photos to bring out the mood." },
  { name: "Video Editing", icon: "fa-solid fa-film", desc: "Cutting and polishing clips into smooth, engaging videos." },
];

/* Roles shown by the hero typewriter */
const ROLES = [
  "Web Developer",
  "Front-End Developer",
  "Creative Designer",
  "Graphic Designer",
  "Photo Editor",
  "Video Editor",
  "IT Professional",
  "UI/UX Enthusiast",
];

/* ==========================================================
   PROJECTS
   - featured: true -> listed under "Featured Projects", otherwise "Additional Projects"
   - client         -> shows "Developed for <client>"; leave out for personal projects
   - shots          -> images in assets/images/projects/. The first one is the card
                       preview, all of them appear in the details window.
                       The occ-voting, panagatan and park-and-go images are TEMPORARY
                       samples: replace them with real screenshots using the same file
                       names (or update the paths here).
   - tech: []       -> shows a "to be added" tag
   - url            -> leave "" and no project link is shown
   ========================================================== */
const IMG = "assets/images/projects/";
const PROJECTS = [
  {
    id: "occ-voting",
    featured: true,
    title: "OCC Voting System",
    category: "Voting System",
    client: "Opol Community College",
    desc: "A digital voting system developed for Opol Community College to manage and organize the student voting process.",
    highlights: ["Digital student voting", "Organized voting management"],
    tech: [], // EDIT ME: e.g. ["PHP", "MySQL"]
    shots: [IMG + "occ-voting-2.jpg", IMG + "occ-voting-1.jpg", IMG + "occ-voting-3.jpg"],
    url: "", // EDIT ME: live demo / repository link
  },
  {
    id: "panagatan-ordering",
    featured: true,
    title: "Panagatan Ordering System",
    category: "Ordering System",
    client: "Panagatan",
    desc: "An ordering management system developed for Panagatan, covering the full ordering flow from the menu to the finished order.",
    highlights: ["Ordering process", "Menu management", "Order tracking"],
    tech: [], // EDIT ME
    shots: [IMG + "panagatan-1.jpg", IMG + "panagatan-2.jpg", IMG + "panagatan-3.jpg"],
    url: "", // EDIT ME
  },
  {
    id: "park-and-go",
    featured: true,
    title: "Park & Go Car Parking System",
    category: "Parking System",
    client: "Park & Go",
    desc: "A car parking management system developed for Park & Go to keep track of parking spaces, vehicles and parking payments.",
    highlights: ["Parking space monitoring", "Vehicle management", "Parking transactions"],
    tech: [], // EDIT ME
    shots: [IMG + "park-and-go-1.jpg", IMG + "park-and-go-2.jpg", IMG + "park-and-go-3.jpg"],
    url: "", // EDIT ME
  },
  {
    id: "stnly-portfolio",
    title: "STNLY Portfolio Website",
    category: "Web Development",
    desc: "My personal portfolio: a responsive, dark and light themed site with animated sections, built from scratch with plain HTML, CSS and JavaScript.",
    highlights: ["Dark and light themes", "Responsive on every screen", "Animated sections"],
    tech: ["HTML", "CSS", "JavaScript"],
    shots: [IMG + "portfolio.jpg"],
    url: "#home",
    label: "View Site",
  },
  {
    id: "stnly-brand",
    title: "STNLY Brand Identity",
    category: "Branding",
    desc: "The STNLY logo mark and its black and orange palette, used across my portfolio, loader and favicon for one consistent look.",
    highlights: ["Logo mark", "Black and orange palette", "Used across the site and favicon"],
    tech: ["Graphic Design", "Branding"],
    shots: [IMG + "brand.jpg"],
    url: "",
  },
  {
    id: "portrait-photo",
    title: "Portrait & Photo Editing",
    category: "Photo Editing",
    desc: "Portrait retouching and color grading, from clean formal shots to moody night photos with balanced light and tone.",
    highlights: ["Portrait retouching", "Color grading"],
    tech: ["Photo Editing", "Color Grading"],
    shots: [IMG + "photo.jpg"],
    url: "",
  },
];

/* ==========================================================
   STNLY portfolio: rendering + behavior.
   Content lives in data.js (CONFIG, SOCIALS, EDUCATION, SKILLS, ROLES, PROJECTS).
   ========================================================== */

/* ---------- Helpers ---------- */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const ESC_MAP = { "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" };
const esc = (t) => String(t).replace(/[&<>"']/g, (c) => ESC_MAP[c]);
const linkAttrs = (u) => (u.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "");
const reduceMotion = matchMedia("(prefers-reduced-motion: reduce)").matches;
const easeInOut = (t) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2);

/* If an image is missing, hide it so the icon placeholder / frame background shows instead */
function guardImages(root = document) {
  $$(".shot img, .frame img", root).forEach((img) => {
    const hide = () => (img.style.visibility = "hidden");
    img.addEventListener("error", hide);
    if (img.complete && img.naturalWidth === 0) hide();
  });
}

/* ==========================================================
   Rendering
   ========================================================== */
const social = (name) => SOCIALS.find((s) => s.name === name);
const socialIcon = (s) => s.svg || `<i class="${s.icon}"></i>`;

/* Hero social links */
$("#heroSocial").innerHTML = SOCIALS.map(
  (s) => `<a href="${esc(s.url)}"${linkAttrs(s.url)} aria-label="${esc(s.name)}">${socialIcon(s)}</a>`,
).join("");

/* Skills */
$("#skillGrid").innerHTML = SKILLS.map(
  (s) => `
  <article class="card glass reveal">
    <div class="skill-icon"><i class="${s.icon}"></i></div>
    <h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p>
  </article>`,
).join("");

/* Education timeline (highest to lowest, each with its school logo) */
$("#eduList").innerHTML = EDUCATION.map(
  (e) => `
  <li class="card glass reveal">
    <div class="school-logo"><img src="${esc(e.logo)}" alt="${esc(e.school)} logo" width="64" height="64" loading="lazy"></div>
    <div><p class="level">${esc(e.level)}</p><h3>${esc(e.school)}</h3></div>
  </li>`,
).join("");

/* Contact info column */
const contactCard = (icon, label, value, href) => {
  const inner = `<span class="ci">${icon}</span><span class="ct"><small>${label}</small><b>${value}</b></span>`;
  return href
    ? `<a class="card glass contact-card reveal" href="${esc(href)}" target="_blank" rel="noopener noreferrer">${inner}</a>`
    : `<div class="card glass contact-card reveal">${inner}</div>`;
};
const phoneText = CONFIG.phone.trim()
  ? esc(CONFIG.phone.trim())
  : CONFIG.phoneFallback.map((p) => `${esc(p.number)} <span class="phone">(${esc(p.carrier)})</span>`).join("<br>");
const fb = social("Facebook");
const ig = social("Instagram");
$("#contactList").innerHTML = [
  contactCard('<i class="fa-solid fa-phone"></i>', "Phone", phoneText, ""),
  contactCard(socialIcon(fb), fb.name, esc(fb.handle), fb.url),
  contactCard(socialIcon(ig), ig.name, esc(ig.handle), ig.url),
].join("");

$("#year").textContent = new Date().getFullYear();

/* ----- Projects: one card template for every project ----- */
const shotHTML = (src, alt) => `
  <span class="shot">
    <span class="shot-ph" aria-hidden="true"><i class="fa-regular fa-image"></i></span>
    <img src="${esc(src)}" alt="${esc(alt)}" loading="lazy" decoding="async">
  </span>`;

const techHTML = (tech) =>
  tech.length
    ? tech.map((t) => `<span>${esc(t)}</span>`).join("")
    : '<span class="tag-ph" title="Technologies will be added soon">Tech stack: to be added</span>';

const clientHTML = (p) =>
  p.client ? `Developed for <b>${esc(p.client)}</b>` : "<b>Personal project</b>";

const projectCard = (p) => `
  <article class="project card glass reveal">
    <button type="button" class="project-media" data-open="${p.id}" aria-label="View details of ${esc(p.title)}">
      ${shotHTML(p.shots[0], p.title + " preview")}
      <span class="project-badge">${esc(p.category)}</span>
      ${p.featured ? '<span class="project-badge featured">Featured</span>' : ""}
    </button>
    <div class="project-body">
      <h3>${esc(p.title)}</h3>
      <p class="project-client">${clientHTML(p)}</p>
      <p class="project-desc">${esc(p.desc)}</p>
      <div class="tags">${techHTML(p.tech)}</div>
      <div class="project-actions">
        <button type="button" class="btn primary sm" data-open="${p.id}">View Details <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></button>
        ${p.url ? `<a class="btn sm ghost" href="${esc(p.url)}"${linkAttrs(p.url)}>${esc(p.label || "View Project")} <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>` : ""}
      </div>
    </div>
  </article>`;

$("#featuredGrid").innerHTML = PROJECTS.filter((p) => p.featured).map(projectCard).join("");
$("#moreProjects").innerHTML = PROJECTS.filter((p) => !p.featured).map(projectCard).join("");

/* ----- Project details modal ----- */
const pModal = $("#pModal");
const pmBody = $("#pmBody");
let pmReturn = null;

function openProject(id) {
  const p = PROJECTS.find((x) => x.id === id);
  if (!p) return;
  pmReturn = document.activeElement;
  const multi = p.shots.length > 1;
  pmBody.innerHTML = `
    <div class="pm-meta"><span class="pm-cat">${esc(p.category)}</span>${p.featured ? '<span class="pm-status"><i class="fa-solid fa-circle-check" aria-hidden="true"></i> Completed</span>' : ""}</div>
    <h3 id="pmTitle">${esc(p.title)}</h3>
    <p class="project-client">${clientHTML(p)}</p>
    <p class="project-desc">${esc(p.desc)}</p>
    ${p.highlights ? `<h5>Key features</h5><ul class="pm-list">${p.highlights.map((h) => `<li><i class="fa-solid fa-check" aria-hidden="true"></i>${esc(h)}</li>`).join("")}</ul>` : ""}
    <h5>Technologies</h5>
    <div class="tags">${techHTML(p.tech)}</div>
    <h5>${multi ? "Screenshots" : "Preview"}</h5>
    <div class="pm-gallery ${multi ? "multi" : ""}">
      ${p.shots.map((s, k) => `<figure>${shotHTML(s, `${p.title} screenshot ${k + 1}`)}</figure>`).join("")}
    </div>
    <div class="project-actions">
      ${
        p.url
          ? `<a class="btn primary sm" href="${esc(p.url)}"${linkAttrs(p.url)} data-close>${esc(p.label || "View Project")} <i class="fa-solid fa-arrow-up-right-from-square" aria-hidden="true"></i></a>`
          : p.featured
            ? '<span class="link-note"><i class="fa-solid fa-link-slash" aria-hidden="true"></i> Live project link: to be added</span>'
            : ""
      }
    </div>`;
  guardImages(pmBody);
  document.body.classList.add("modal-open");
  pModal.showModal();
  pModal.scrollTop = 0;
  $("#pmClose").focus();
}
const closeProject = () => pModal.open && pModal.close();

pModal.addEventListener("close", () => {
  document.body.classList.remove("modal-open");
  if (pmReturn && pmReturn.focus) pmReturn.focus();
});
pModal.addEventListener("click", (e) => {
  if (e.target === pModal || e.target.closest("[data-close]")) closeProject();
});
$("#pmClose").addEventListener("click", closeProject);
document.addEventListener("click", (e) => {
  const trigger = e.target.closest("[data-open]");
  if (trigger) openProject(trigger.dataset.open);
});

guardImages();

/* ==========================================================
   Contact form: validates, then opens the visitor's email app (mailto)
   ========================================================== */
const form = $("#contactForm");
const note = $("#formNote");
const EMAIL_RE = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const RULES = {
  name: (v) => (v ? "" : "Please enter your full name."),
  email: (v) =>
    !v
      ? "Please enter your email address."
      : EMAIL_RE.test(v)
        ? ""
        : "Please enter a valid email address (e.g. name@example.com).",
  subject: (v) => (v ? "" : "Please enter a subject."),
  message: (v) =>
    !v
      ? "Please write a message."
      : v.length < 10
        ? "Your message is a bit short. Please add a few more details."
        : "",
};
function setNote(text, type) {
  note.textContent = text;
  note.className = "form-note" + (type ? " " + type : "");
}
function checkField(input) {
  const msg = RULES[input.name](input.value.trim());
  $("#err-" + input.name).textContent = msg;
  input.setAttribute("aria-invalid", msg ? "true" : "false");
  input.classList.toggle("invalid", !!msg);
  return !msg;
}
const fields = $$("#contactForm [name]");
fields.forEach((f) => {
  f.addEventListener("blur", () => f.value && checkField(f));
  f.addEventListener("input", () => f.classList.contains("invalid") && checkField(f));
});
form.addEventListener("submit", (e) => {
  e.preventDefault();
  const results = fields.map(checkField); /* check every field, no short-circuit */
  if (results.includes(false)) {
    fields.find((f) => f.classList.contains("invalid")).focus();
    setNote("Please fix the highlighted fields before sending.", "error");
    return;
  }
  const v = Object.fromEntries(fields.map((f) => [f.name, f.value.trim()]));
  const subject = v.subject.replace(/[\r\n]+/g, " ");
  const body = [
    "Name: " + v.name,
    "Email: " + v.email,
    "Subject: " + subject,
    "",
    "Message:",
    v.message.replace(/\r?\n/g, "\r\n"),
  ].join("\r\n");
  const a = document.createElement("a");
  a.href = `mailto:${CONFIG.email}?subject=${encodeURIComponent(subject)}&body=${encodeURIComponent(body)}`;
  document.body.appendChild(a);
  a.click();
  a.remove();
  /* Opening the email app is not the same as sending: be honest about it */
  setNote(
    `Your email app should now open with your message filled in. Please press Send there to deliver it. If nothing opened, email me directly at ${CONFIG.email}.`,
    "info",
  );
});

/* ==========================================================
   Mobile menu
   ========================================================== */
const burger = $("#burger");
const menu = $("#menu");
function setMenu(open) {
  menu.classList.toggle("open", open);
  burger.setAttribute("aria-expanded", String(open));
  burger.innerHTML = `<i class="fa-solid ${open ? "fa-xmark" : "fa-bars"}"></i>`;
}
burger.addEventListener("click", (e) => {
  e.stopPropagation();
  setMenu(!menu.classList.contains("open"));
});
$$("#menu a").forEach((a) => a.addEventListener("click", () => setMenu(false)));
document.addEventListener("click", (e) => {
  if (!e.target.closest("#nav")) setMenu(false);
});
addEventListener("keydown", (e) => e.key === "Escape" && setMenu(false));
addEventListener("resize", () => innerWidth > 860 && setMenu(false));

/* ==========================================================
   Active nav link (highlights the section in view)
   ========================================================== */
const navLinks = $$("#menu a");
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      navLinks.forEach((l) => l.classList.toggle("active", l.getAttribute("href") === "#" + e.target.id));
    });
  },
  { rootMargin: "-45% 0px -50% 0px" },
);
$$("main section").forEach((s) => spy.observe(s));

/* ==========================================================
   Scroll reveal (runs after rendering so generated cards are included)
   ========================================================== */
const revealObserver = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((e) => {
      if (!e.isIntersecting) return;
      e.target.classList.add("show");
      obs.unobserve(e.target);
    });
  },
  { threshold: 0.12 },
);
$$(".reveal").forEach((el, i) => {
  if (el.closest(".grid, .stack, .timeline, .project-grid")) {
    el.style.transitionDelay = (i % 4) * 90 + "ms";
  }
  revealObserver.observe(el);
});

/* ==========================================================
   Loading screen (fixed duration, independent of page load speed)
   ========================================================== */
const LOAD_MS = 2000;
const loader = $("#loader");
const fillImg = $("#logoFill");
const loaderBar = $("#loaderBar");
const loaderPct = $("#loaderPct");
const loadStart = performance.now();
(function tick(now) {
  const t = Math.min((now - loadStart) / LOAD_MS, 1);
  const p = easeInOut(t) * 100;
  fillImg.style.clipPath = `inset(${100 - p}% 0 0 0)`;
  loaderBar.style.width = p + "%";
  loaderPct.textContent = Math.round(p);
  if (t < 1) requestAnimationFrame(tick);
})(loadStart);
setTimeout(() => {
  loader.classList.add("done");
  document.body.classList.remove("loading");
  setTimeout(() => {
    loader.remove();
    document.body.classList.add("nav-ready"); /* nav appears only now */
  }, 900);
}, LOAD_MS);

/* ==========================================================
   Light / dark mode
   ========================================================== */
const themeBtn = $("#themeBtn");
const root = document.documentElement;
function setTheme(theme, save) {
  root.dataset.theme = theme;
  themeBtn.innerHTML = `<i class="fa-solid ${theme === "dark" ? "fa-sun" : "fa-moon"}"></i>`;
  themeBtn.setAttribute("aria-label", theme === "dark" ? "Switch to light mode" : "Switch to dark mode");
  if (save) {
    try {
      localStorage.setItem("theme", theme);
    } catch {}
  }
}
setTheme(root.dataset.theme || "dark");
themeBtn.addEventListener("click", () => setTheme(root.dataset.theme === "dark" ? "light" : "dark", true));

/* ==========================================================
   Pointer effects (desktop only): card spotlight, image tilt, magnetic buttons, parallax glows
   ========================================================== */
if (!reduceMotion && matchMedia("(hover: hover)").matches) {
  $$(".card").forEach((card) =>
    card.addEventListener("pointermove", (e) => {
      const b = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - b.left + "px");
      card.style.setProperty("--my", e.clientY - b.top + "px");
    }),
  );
  $$(".tilt").forEach((frame) => {
    const img = $("img", frame);
    frame.addEventListener("pointermove", (e) => {
      const b = frame.getBoundingClientRect();
      const x = (e.clientX - b.left) / b.width - 0.5;
      const y = (e.clientY - b.top) / b.height - 0.5;
      img.style.transform = `perspective(700px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
    });
    frame.addEventListener("pointerleave", () => (img.style.transform = ""));
  });
}
if (!reduceMotion && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  $$(".btn, .hero-social a").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const b = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - b.left - b.width / 2) * 0.18}px ${(e.clientY - b.top - b.height / 2) * 0.25}px`;
    });
    el.addEventListener("pointerleave", () => (el.style.translate = ""));
  });
  const orbs = $$(".orb");
  addEventListener(
    "scroll",
    () => orbs.forEach((o, i) => (o.style.translate = `0 ${scrollY * (0.05 + i * 0.04)}px`)),
    { passive: true },
  );
}

/* ==========================================================
   Smooth scrolling to sections (eased, accounts for the fixed navbar)
   ========================================================== */
root.style.scrollBehavior = "auto"; /* the eased scroll below replaces CSS smooth scrolling */
let scrollRaf;
function scrollToY(y) {
  cancelAnimationFrame(scrollRaf);
  const from = scrollY;
  const dist = y - from;
  if (reduceMotion || Math.abs(dist) < 2) return scrollTo(0, y);
  const dur = Math.min(1100, 450 + Math.abs(dist) * 0.25);
  const start = performance.now();
  const stop = () => cancelAnimationFrame(scrollRaf);
  addEventListener("wheel", stop, { once: true, passive: true });
  addEventListener("touchstart", stop, { once: true, passive: true });
  (function step(now) {
    const t = Math.min((now - start) / dur, 1);
    scrollTo(0, from + dist * easeInOut(t));
    if (t < 1) scrollRaf = requestAnimationFrame(step);
  })(start);
}
$$('a[href^="#"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = id.length > 1 ? $(id) : null;
    if (!target) return;
    e.preventDefault();
    scrollToY(target.id === "home" ? 0 : target.getBoundingClientRect().top + scrollY);
    history.replaceState(null, "", id);
  }),
);

/* ==========================================================
   Typewriter (starts after the loading screen)
   ========================================================== */
const typed = $("#typed");
const TYPE_SPEED = 45;
const ERASE_SPEED = 25;
const WORD_PAUSE = 2000;
const NEXT_WORD_PAUSE = 500;
const STATIC_WORD_PAUSE = 2500;
let role = 0;
let chars = 0;
let phase = "typing"; /* typing -> pause -> erasing */

function typeStep() {
  const word = ROLES[role];
  if (phase === "typing") {
    chars = Math.min(chars + 1, word.length);
    typed.textContent = word.slice(0, chars);
    if (chars === word.length) {
      phase = "pause";
      return setTimeout(typeStep, WORD_PAUSE);
    }
    return setTimeout(typeStep, TYPE_SPEED);
  }
  if (phase === "pause") {
    phase = "erasing";
    return setTimeout(typeStep, ERASE_SPEED);
  }
  chars = Math.max(chars - 1, 0);
  typed.textContent = word.slice(0, chars);
  if (chars === 0) {
    role = (role + 1) % ROLES.length;
    phase = "typing";
    return setTimeout(typeStep, NEXT_WORD_PAUSE);
  }
  setTimeout(typeStep, ERASE_SPEED);
}
/* Reduced-motion visitors still get the role changes, without the typing animation */
function rotateStatic() {
  typed.textContent = ROLES[role];
  role = (role + 1) % ROLES.length;
  setTimeout(rotateStatic, STATIC_WORD_PAUSE);
}
setTimeout(reduceMotion ? rotateStatic : typeStep, LOAD_MS + 700);

/* ==========================================================
   Scroll progress bar + navbar state
   ========================================================== */
const progress = $("#progress");
const navEl = $("#nav");
let lastY = 0;
let ticking = false;
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  navEl.classList.toggle("scrolled", scrollY > 30);
  if (menu.classList.contains("open") && Math.abs(scrollY - lastY) > 8) setMenu(false);
  lastY = scrollY;
  ticking = false;
}
addEventListener(
  "scroll",
  () => {
    if (ticking) return;
    ticking = true;
    requestAnimationFrame(onScroll);
  },
  { passive: true },
);
onScroll();

/* Back/forward cache restores would skip the loader: always reload so every visit runs it */
addEventListener("pageshow", (e) => e.persisted && location.reload());
