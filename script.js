/* ==========================================================
   EASY-EDIT SETTINGS: change your details here
   ========================================================== */
const CONFIG = {
  email: "Stanleynavarro1321122@gmail.com", // Used for the email links
  phone: "", // EDIT ME: add your number, e.g. "+63 912 345 6789". Left empty on purpose.
};

const SOCIALS = [
  {
    name: "Facebook",
    icon: "fa-brands fa-facebook-f",
    url: "https://www.facebook.com/navarro.navarro1321122",
  },

  {
    name: "Gmail",
    svg: '<svg viewBox="0 0 24 24" width="1em" height="1em" fill="currentColor" aria-hidden="true"><path d="M2 6.5v11A1.5 1.5 0 0 0 3.5 19H6V9.9l6 4.5 6-4.5V19h2.5a1.5 1.5 0 0 0 1.5-1.5v-11c0-1.4-1.6-2.2-2.7-1.4L12 10.2 4.7 5.1C3.6 4.3 2 5.1 2 6.5z"/></svg>',
    url:
      "https://mail.google.com/mail/?view=cm&fs=1&to=" +
      encodeURIComponent(CONFIG.email),
  },

  {
    name: "Instagram",
    icon: "fa-brands fa-instagram",
    url: "https://www.instagram.com/stnlycrl/?hl=en",
  },
];

const EDUCATION = [
  {
    level: "College",
    school: "Opol Community College",
    logo: "images/schools/opol-community-college.jpg",
  },
  {
    level: "Senior High School",
    school: "PHINMA Cagayan de Oro College",
    logo: "images/schools/phinma-cdo-college.jpg",
  },
  {
    level: "High School",
    school: "Bulua National High School",
    logo: "images/schools/bulua-national-high-school.jpg",
  },
  {
    level: "Elementary",
    school: "Bulua Central School",
    logo: "images/schools/bulua-central-school.jpg",
  },
];

const SKILLS = [
  {
    name: "HTML",
    icon: "fa-brands fa-html5",
    desc: "Structuring web pages with clean, meaningful markup.",
  },
  {
    name: "CSS",
    icon: "fa-brands fa-css3-alt",
    desc: "Styling layouts and making pages look good on any screen.",
  },
  {
    name: "JavaScript",
    icon: "fa-brands fa-js",
    desc: "Adding interactions and behavior to websites.",
  },
  {
    name: "Programming",
    icon: "fa-solid fa-terminal",
    desc: "Learning logic and problem solving through code.",
  },
  {
    name: "Web Development",
    icon: "fa-solid fa-globe",
    desc: "Putting it all together to build working websites.",
  },
  {
    name: "Graphic Design",
    icon: "fa-solid fa-pen-nib",
    desc: "Creating logos and visuals with a clean, consistent look.",
  },
  {
    name: "Photo Editing",
    icon: "fa-solid fa-camera-retro",
    desc: "Retouching and color grading photos to bring out the mood.",
  },
  {
    name: "Video Editing",
    icon: "fa-solid fa-film",
    desc: "Cutting and polishing clips into smooth, engaging videos.",
  },
];

/* Projects: image = preview in images/projects/. Leave url empty and no button is shown. */
const PROJECTS = [
  {
    title: "STNLY Portfolio Website",
    desc: "My personal portfolio: a responsive, dark and light themed site with animated sections, built from scratch with plain HTML, CSS and JavaScript.",
    tech: ["HTML", "CSS", "JavaScript"],
    image: "images/projects/portfolio.jpg",
    url: "",
    
  },
  {
    title: "STNLY Brand Identity",
    desc: "The STNLY logo mark and its black and orange palette, used across my portfolio, loader and favicon for one consistent look.",
    tech: ["Graphic Design", "Branding"],
    image: "images/projects/brand.jpg",
    url: "",
  },
  {
    title: "Portrait & Photo Editing",
    desc: "Portrait retouching and color grading, from clean formal shots to moody night photos with balanced light and tone.",
    tech: ["Photo Editing", "Color Grading"],
    image: "images/projects/photo.jpg",
    url: "",
  },
];

/* ==========================================================
   Rendering helpers
   ========================================================== */
const $ = (s, el = document) => el.querySelector(s);
const $$ = (s, el = document) => [...el.querySelectorAll(s)];
const esc = (t) =>
  String(t).replace(
    /[&<>"']/g,
    (c) =>
      ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[
        c
      ],
  );

$("#skillGrid").innerHTML = SKILLS.map(
  (s) => `
  <article class="card glass reveal">
    <div class="skill-icon"><i class="${s.icon}"></i></div>
    <h3>${esc(s.name)}</h3><p>${esc(s.desc)}</p>
  </article>`,
).join("");

$("#projectGrid").innerHTML = PROJECTS.map(
  (p, i) => `
  <article class="card glass project reveal">
    <div class="thumb">
      <img src="${esc(p.image)}" alt="${esc(p.title)} preview" width="800" height="500" loading="lazy">
      <span class="num">0${i + 1}</span>
    </div>
    <div class="body"><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
    <div class="tags">${p.tech.map((t) => `<span>${esc(t)}</span>`).join("")}</div>
    ${p.url ? `<a class="btn primary sm" href="${esc(p.url)}"${p.url.startsWith("http") ? ' target="_blank" rel="noopener"' : ""}>${esc(p.label || "View Project")} <i class="fa-solid fa-arrow-right" aria-hidden="true"></i></a>` : ""}</div>
  </article>`,
).join("");

const ext = (u) =>
  u.startsWith("http") ? ' target="_blank" rel="noopener noreferrer"' : "";
const socialHTML = SOCIALS.map(
  (s) =>
    `<a class="glass" href="${esc(s.url)}"${ext(s.url)} aria-label="${esc(s.name)}">${s.svg || `<i class="${s.icon}"></i>`}</a>`,
).join("");
const heroSocial = $("#heroSocial");
if (heroSocial) {
  heroSocial.innerHTML = SOCIALS.map(
    (s) =>
      `<a href="${esc(s.url)}"${ext(s.url)} aria-label="${esc(s.name)}">${s.svg || `<i class="${s.icon}"></i>`}</a>`,
  ).join("");
}


/* Education timeline (highest to lowest, each with its official school logo) */
$("#eduList").innerHTML = EDUCATION.map(
  (e) => `
  <li class="card glass reveal">
    <div class="school-logo"><img src="${esc(e.logo)}" alt="${esc(e.school)} logo" width="64" height="64" loading="lazy"></div>
    <div><p class="level">${esc(e.level)}</p><h3>${esc(e.school)}</h3></div></li>`,
).join("");

/* Contact info column: phone, Facebook, Instagram */
const ICON = {
  phone: '<i class="fa-solid fa-phone"></i>',
  fb: `<i class="${SOCIALS[0].icon}"></i>`,
  ig: `<i class="${SOCIALS[2].icon}"></i>`,
};
const card = (icon, label, value, href) => {
  const inner = `<span class="ci">${icon}</span><span class="ct"><small>${label}</small><b>${value}</b></span>`;
  return href
    ? `<a class="card glass contact-card reveal" href="${href}" target="_blank" rel="noopener noreferrer">${inner}</a>`
    : `<div class="card glass contact-card reveal">${inner}</div>`;
};
const ph = CONFIG.phone.trim();
$("#contactList").innerHTML = [
  card(
    ICON.phone,
    "Phone",
    ph
      ? esc(ph)
      : '09944043262 <span class="phone">(DITO)</span><br>09556827531 <span class="phone">(TM)</span>',
    "",
  ),
  card(ICON.fb, "Facebook", "navarro.navarro1321122", SOCIALS[0].url),
  card(ICON.ig, "Instagram", "@stnlycrl", SOCIALS[2].url),
].join("");

/* Contact form: validates, then opens the visitor's email app (mailto) */
const form = $("#contactForm"),
  note = $("#formNote");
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
  const err = $("#err-" + input.name);
  err.textContent = msg;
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
  const href =
    "mailto:" +
    CONFIG.email +
    "?subject=" +
    encodeURIComponent(subject) +
    "&body=" +
    encodeURIComponent(body);
  const a = document.createElement("a");
  a.href = href;
  document.body.appendChild(a);
  a.click();
  a.remove();
  /* Opening the email app is not the same as sending: be honest about it */
  setNote(
    "Your email app should now open with your message filled in. Please press Send there to deliver it. If nothing opened, email me directly at " +
      CONFIG.email +
      ".",
    "info",
  );
});

$("#year").textContent = new Date().getFullYear();

/* If the photo is missing, show an icon placeholder instead of a broken image */
$$(".frame img").forEach((img) => {
  const mark = () => (img.style.visibility = "hidden");
  img.addEventListener("error", mark);
  if (img.complete && img.naturalWidth === 0) mark();
});

/* ==========================================================
   Mobile menu
   ========================================================== */
const burger = $("#burger"),
  menu = $("#menu");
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
addEventListener("keydown", (e) => {
  if (e.key === "Escape") setMenu(false);
});
addEventListener("resize", () => {
  if (innerWidth > 860) setMenu(false);
});

/* ==========================================================
   Active nav link (highlights the section in view)
   ========================================================== */
const links = $$("#menu a");
const spy = new IntersectionObserver(
  (entries) => {
    entries.forEach((e) => {
      if (e.isIntersecting)
        links.forEach((l) =>
          l.classList.toggle(
            "active",
            l.getAttribute("href") === "#" + e.target.id,
          ),
        );
    });
  },
  { rootMargin: "-45% 0px -50% 0px" },
);
$$("main section").forEach((s) => spy.observe(s));

/* ==========================================================
   Scroll reveal
   ========================================================== */
const reveal = new IntersectionObserver(
  (entries, obs) => {
    entries.forEach((e) => {
      if (e.isIntersecting) {
        e.target.classList.add("show");
        obs.unobserve(e.target);
      }
    });
  },
  { threshold: 0.12 },
);
$$(".reveal").forEach((el, i) => {
  if (el.closest(".grid, .stack, .timeline"))
    el.style.transitionDelay = (i % 4) * 90 + "ms";
  reveal.observe(el);
});

/* ==========================================================
   Loading screen: exactly 6 seconds, independent of page load speed.
   The timer starts here, when the loader is first on screen.
   ========================================================== */
const reduce = matchMedia("(prefers-reduced-motion: reduce)").matches;
const loader = $("#loader"),
  fillImg = $("#logoFill"),
  bar = $("#loaderBar"),
  pct = $("#loaderPct");
const LOAD_MS = 3000,
  t0 = performance.now();
const easeIO = (t) =>
  t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2;
(function tick(now) {
  const t = Math.min((now - t0) / LOAD_MS, 1),
    p = easeIO(t) * 100;
  fillImg.style.clipPath = `inset(${100 - p}% 0 0 0)`;
  bar.style.width = p + "%";
  pct.textContent = Math.round(p);
  if (t < 1) requestAnimationFrame(tick);
})(t0);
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
const themeBtn = $("#themeBtn"),
  root = document.documentElement;
function setTheme(t, save) {
  root.dataset.theme = t;
  themeBtn.innerHTML = `<i class="fa-solid ${t === "dark" ? "fa-sun" : "fa-moon"}"></i>`;
  themeBtn.setAttribute(
    "aria-label",
    t === "dark" ? "Switch to light mode" : "Switch to dark mode",
  );
  if (save)
    try {
      localStorage.setItem("theme", t);
    } catch {}
}
setTheme(root.dataset.theme || "dark");
themeBtn.addEventListener("click", () =>
  setTheme(root.dataset.theme === "dark" ? "light" : "dark", true),
);

/* ==========================================================
   Pointer effects: card spotlight + gentle image tilt (desktop only)
   ========================================================== */
if (!reduce && matchMedia("(hover: hover)").matches) {
  $$(".card").forEach((card) =>
    card.addEventListener("pointermove", (e) => {
      const b = card.getBoundingClientRect();
      card.style.setProperty("--mx", e.clientX - b.left + "px");
      card.style.setProperty("--my", e.clientY - b.top + "px");
    }),
  );
  $$(".tilt").forEach((f) => {
    const img = $("img", f);
    f.addEventListener("pointermove", (e) => {
      const b = f.getBoundingClientRect(),
        x = (e.clientX - b.left) / b.width - 0.5,
        y = (e.clientY - b.top) / b.height - 0.5;
      img.style.transform = `perspective(700px) rotateY(${x * 5}deg) rotateX(${-y * 5}deg)`;
    });
    f.addEventListener("pointerleave", () => (img.style.transform = ""));
  });
}

/* ==========================================================
   Smooth scrolling to sections (eased, accounts for the sticky navbar)
   ========================================================== */
document.documentElement.style.scrollBehavior = "auto";
let scrollRaf;
function scrollToY(y) {
  cancelAnimationFrame(scrollRaf);
  const from = scrollY,
    dist = y - from;
  if (reduce || Math.abs(dist) < 2) return scrollTo(0, y);
  const dur = Math.min(1100, 450 + Math.abs(dist) * 0.25),
    start = performance.now();
  const stop = () => cancelAnimationFrame(scrollRaf);
  addEventListener("wheel", stop, { once: true, passive: true });
  addEventListener("touchstart", stop, { once: true, passive: true });
  (function step(now) {
    const t = Math.min((now - start) / dur, 1);
    scrollTo(0, from + dist * easeIO(t));
    if (t < 1) scrollRaf = requestAnimationFrame(step);
  })(start);
}
$$('a[href^="#"]').forEach((a) =>
  a.addEventListener("click", (e) => {
    const id = a.getAttribute("href");
    const target = id.length > 1 ? $(id) : null;
    if (!target) return;
    e.preventDefault();
    scrollToY(
      target.id === "home" ? 0 : target.getBoundingClientRect().top + scrollY,
    );
    history.replaceState(null, "", id);
  }),
);

/* ==========================================================
   Typewriter (starts when the loading screen ends)
   Layout stays stable: the line has a fixed min-height in CSS.
   ========================================================== */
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

const typed = $("#typed");

// Typewriter timing: type → pause → erase → next word.
const TYPE_SPEED = 45;
const ERASE_SPEED = 25;
const WORD_PAUSE = 2000;
const NEXT_WORD_PAUSE = 500;

let role = 0;
let chars = 0;
let phase = "typing";

function typeStep() {
  const word = ROLES[role];

  if (phase === "typing") {
    chars = Math.min(chars + 1, word.length);
    typed.textContent = word.slice(0, chars);

    if (chars === word.length) {
      phase = "pause";
      setTimeout(typeStep, WORD_PAUSE);
      return;
    }

    setTimeout(typeStep, TYPE_SPEED);
    return;
  }

  if (phase === "pause") {
    phase = "erasing";
    setTimeout(typeStep, ERASE_SPEED);
    return;
  }

  // Erase one character at a time, then move to the next role.
  chars = Math.max(chars - 1, 0);
  typed.textContent = word.slice(0, chars);

  if (chars === 0) {
    role = (role + 1) % ROLES.length;
    phase = "typing";
    setTimeout(typeStep, NEXT_WORD_PAUSE);
    return;
  }

  setTimeout(typeStep, ERASE_SPEED);
}

// Reduced-motion users still get the role changes without the typing animation.
function rotateStatic() {
  typed.textContent = ROLES[role];
  role = (role + 1) % ROLES.length;
  setTimeout(rotateStatic, 2500);
}

setTimeout(() => {
  if (reduce) {
    typed.textContent = ROLES[0];
    role = 1 % ROLES.length;
    setTimeout(rotateStatic, 2500);
  } else {
    typeStep();
  }
}, LOAD_MS + 700);

/* ==========================================================
   Scroll progress bar + always-visible navbar
   ========================================================== */
const progress = $("#progress"),
  navEl = $("#nav");
let lastY = 0,
  ticking = false;
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  progress.style.transform = `scaleX(${max > 0 ? scrollY / max : 0})`;
  navEl.classList.toggle("scrolled", scrollY > 30);
  if (menu.classList.contains("open") && Math.abs(scrollY - lastY) > 8)
    setMenu(false);
  lastY = scrollY;
  ticking = false;
}
addEventListener(
  "scroll",
  () => {
    if (!ticking) {
      ticking = true;
      requestAnimationFrame(onScroll);
    }
  },
  { passive: true },
);
onScroll();

/* Magnetic buttons + project card tilt (desktop pointer only) */
if (!reduce && matchMedia("(hover: hover) and (pointer: fine)").matches) {
  $$(".btn, .hero-social a").forEach((el) => {
    el.addEventListener("pointermove", (e) => {
      const b = el.getBoundingClientRect();
      el.style.translate = `${(e.clientX - b.left - b.width / 2) * 0.18}px ${(e.clientY - b.top - b.height / 2) * 0.25}px`;
    });
    el.addEventListener("pointerleave", () => (el.style.translate = ""));
  });
  $$(".project").forEach((c) => {
    c.addEventListener("pointermove", (e) => {
      const b = c.getBoundingClientRect(),
        x = (e.clientX - b.left) / b.width - 0.5,
        y = (e.clientY - b.top) / b.height - 0.5;
      c.style.setProperty("--rx", `${-y * 6}deg`);
      c.style.setProperty("--ry", `${x * 6}deg`);
    });
    c.addEventListener("pointerleave", () => {
      c.style.setProperty("--rx", "0deg");
      c.style.setProperty("--ry", "0deg");
    });
  });
  /* Soft parallax on the background glows */
  const orbs = $$(".orb");
  addEventListener(
    "scroll",
    () =>
      orbs.forEach(
        (o, i) => (o.style.translate = `0 ${scrollY * (0.05 + i * 0.04)}px`),
      ),
    { passive: true },
  );
}

/* Back/forward cache restores would skip the loader: always reload so every visit runs it */
addEventListener("pageshow", (e) => {
  if (e.persisted) location.reload();
});
