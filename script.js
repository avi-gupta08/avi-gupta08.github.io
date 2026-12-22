/* Edit your links here. Leave a value empty to show it as "coming soon". */
const EMAIL = "avig.iit30@gmail.com"; // your address, e.g. "you@example.com"

const LINKS = {
  github: "https://github.com/avi-gupta08",      // "https://github.com/your-username"
  linkedin: "https://www.linkedin.com/in/avigupta08/",    // "https://www.linkedin.com/in/your-profile"
  kairo: "",
  spectragap: "",
  beam: "https://beam-deflection-buckling-analyzer.netlify.app",
  md: "https://github.com/sudo-CuriousLad/MolecularDynamics",
  toofast: ""
};

document.documentElement.classList.add("js");
document.getElementById("year").textContent = new Date().getFullYear();

/* Apply links, or mark placeholders */
document.querySelectorAll("[data-link]").forEach((a) => {
  const url = LINKS[a.dataset.link];
  if (url) {
    a.href = url;
    if (url.startsWith("http")) { a.target = "_blank"; a.rel = "noopener noreferrer"; }
  } else {
    a.setAttribute("role", "link");
    a.setAttribute("aria-disabled", "true");
    a.title = "Link coming soon";
    a.append(" (soon)");
  }
});

/* Mobile menu */
const menu = document.querySelector(".menu");
const list = document.getElementById("links");
function setMenu(open) {
  list.classList.toggle("open", open);
  menu.setAttribute("aria-expanded", String(open));
}
menu.addEventListener("click", () => setMenu(!list.classList.contains("open")));
list.addEventListener("click", (e) => { if (e.target.closest("a")) setMenu(false); });
document.addEventListener("keydown", (e) => { if (e.key === "Escape") setMenu(false); });

/* Hero crystal lattice: atoms are pushed by the pointer and spring back */
const canvas = document.getElementById("lattice");
const ctx = canvas.getContext("2d");
const still = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
const GAP = 54;
let atoms = [], width = 0, height = 0, pointer = null, visible = true;

function build() {
  const scale = window.devicePixelRatio || 1;
  width = canvas.clientWidth;
  height = canvas.clientHeight;
  canvas.width = width * scale;
  canvas.height = height * scale;
  ctx.setTransform(scale, 0, 0, scale, 0, 0);
  atoms = [];
  const rowH = GAP * Math.sqrt(3) / 2;
  for (let r = 0; r * rowH < height + GAP; r++) {
    for (let x = (r % 2) * GAP / 2; x < width + GAP; x += GAP) {
      atoms.push({ hx: x, hy: r * rowH, x, y: r * rowH });
    }
  }
  draw(0);
}

function draw(time) {
  ctx.clearRect(0, 0, width, height);
  for (const a of atoms) {
    // Gentle thermal vibration around each lattice site
    let tx = a.hx + (still ? 0 : Math.sin(time / 900 + a.hy) * 1.5);
    let ty = a.hy + (still ? 0 : Math.cos(time / 1100 + a.hx) * 1.5);
    if (pointer) {
      const dx = a.hx - pointer.x, dy = a.hy - pointer.y;
      const d = Math.hypot(dx, dy) || 1;
      const push = Math.max(0, 1 - d / 140) * 28;
      tx += dx / d * push;
      ty += dy / d * push;
    }
    a.x += (tx - a.x) * 0.08;
    a.y += (ty - a.y) * 0.08;

    // Bond to lattice site, then the atom
    ctx.strokeStyle = "rgba(59,130,246,.18)";
    ctx.beginPath();
    ctx.moveTo(a.x - GAP / 2, a.y);
    ctx.lineTo(a.x, a.y);
    ctx.lineTo(a.x - GAP / 4, a.y - GAP * 0.43);
    ctx.stroke();
    ctx.fillStyle = "rgba(125,176,255,.7)";
    ctx.beginPath();
    ctx.arc(a.x, a.y, 2.2, 0, Math.PI * 2);
    ctx.fill();
  }
}

function loop(time) {
  if (visible) draw(time);
  requestAnimationFrame(loop);
}

const hero = document.querySelector(".hero");
if (!still) {
  hero.addEventListener("pointermove", (e) => {
    const box = canvas.getBoundingClientRect();
    pointer = { x: e.clientX - box.left, y: e.clientY - box.top };
  });
  hero.addEventListener("pointerleave", () => { pointer = null; });
  new IntersectionObserver(([entry]) => { visible = entry.isIntersecting; }).observe(hero);
  requestAnimationFrame(loop);
}
window.addEventListener("resize", build);
build();

/* Email: show the address and copy it, without opening a mail app */
document.getElementById("email-btn").addEventListener("click", async () => {
  const out = document.getElementById("email-out");
  if (!EMAIL) { out.textContent = "Email address not added yet."; return; }
  out.textContent = EMAIL;
  try {
    await navigator.clipboard.writeText(EMAIL);
    out.textContent = EMAIL + " (copied)";
  } catch { /* the address stays visible to copy by hand */ }
});

/* Project filters */
const filters = document.querySelectorAll("[data-filter]");
filters.forEach((button) => button.addEventListener("click", () => {
  const pick = button.dataset.filter;
  filters.forEach((b) => b.setAttribute("aria-pressed", String(b === button)));
  document.querySelectorAll(".project").forEach((p) => {
    p.hidden = pick !== "all" && p.dataset.cat !== pick;
  });
}));

/* Screenshot viewer */
const viewer = document.getElementById("viewer");
document.querySelectorAll("button.shot").forEach((button) => button.addEventListener("click", () => {
  const source = button.querySelector("img");
  const big = viewer.querySelector("img");
  big.src = source.src;
  big.alt = source.alt;
  viewer.showModal();
}));
viewer.addEventListener("click", (e) => { if (e.target === viewer) viewer.close(); });

/* Spotlight follows the pointer over cards */
document.querySelectorAll(".project, .glass").forEach((card) => {
  card.addEventListener("pointermove", (e) => {
    const box = card.getBoundingClientRect();
    card.style.setProperty("--x", e.clientX - box.left + "px");
    card.style.setProperty("--y", e.clientY - box.top + "px");
  });
});

/* Scroll progress and current section in the menu */
const navLinks = document.querySelectorAll("#links a");
function onScroll() {
  const max = document.documentElement.scrollHeight - innerHeight;
  document.getElementById("progress").style.transform = `scaleX(${max ? scrollY / max : 0})`;
  let current = "";
  document.querySelectorAll("main section[id]").forEach((sec) => {
    if (sec.getBoundingClientRect().top < innerHeight * 0.4) current = sec.id;
  });
  navLinks.forEach((a) => a.toggleAttribute("aria-current", a.hash === "#" + current));
}
addEventListener("scroll", onScroll, { passive: true });
onScroll();
