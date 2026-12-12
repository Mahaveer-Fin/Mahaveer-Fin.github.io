/* EDIT GUIDE (main.js)
   Edit the DATA block below: skills, projects, certificates and testimonials.
   - Add a project: copy one object in "projects", change it. "cat" creates the filter buttons automatically.
   - Add images in assets/ and put the path in "img" (leave "" for a gradient placeholder).
   - Skill "lvl" is a % bar. Keep it honest. Replace all [BRACKETS]. */
const DATA = {
  skills: [
    {n:"Bookkeeping & Reconciliation", lvl:90}, {n:"Accounts Payable & Receivable", lvl:90},
    {n:"GST & Tax Filing", lvl:80}, {n:"QuickBooks, Xero, Tally", lvl:85},
    {n:"Advanced Excel", lvl:85}, {n:"SAP ERP (ECC) Master Data", lvl:60}
  ],
  projects: [
    {title:"[PROJECT NAME 1]", cat:"[Category A]", desc:"[What it is, the problem you solved and the result.]", tech:["[Tool 1]","[Tool 2]"], img:"", demo:"#", code:"#"},
    {title:"[PROJECT NAME 2]", cat:"[Category B]", desc:"[What it is, the problem you solved and the result.]", tech:["[Tool 1]","[Tool 2]"], img:"", demo:"#", code:"#"},
    {title:"[PROJECT NAME 3]", cat:"[Category A]", desc:"[What it is, the problem you solved and the result.]", tech:["[Tool 1]","[Tool 2]"], img:"", demo:"#", code:"#"}
  ],
  certs: [
    {title:"Tally ERP 9 with GST", issuer:"DLI Jodhpur", date:"[YEAR]", link:"", img:""},
    {title:"QuickBooks Online", issuer:"KMPG Institute", date:"[YEAR]", link:"", img:""},
    {title:"Computer & MS Office", issuer:"DLI Jodhpur", date:"[YEAR]", link:"", img:""}
  ],
  reviews: [
    {name:"[CLIENT NAME]", role:"[ROLE, COMPANY]", quote:"[WHAT THEY SAID ABOUT WORKING WITH YOU]", stars:5, photo:""},
    {name:"[CLIENT NAME]", role:"[ROLE, COMPANY]", quote:"[WHAT THEY SAID ABOUT WORKING WITH YOU]", stars:5, photo:""}
  ]
};

const $ = (s, r = document) => r.querySelector(s);
const esc = s => String(s).replace(/[&<>"]/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;"}[c]));
const root = document.documentElement;

/* Theme */
$("#theme").addEventListener("click", () => {
  const next = root.dataset.theme === "light" ? "dark" : "light";
  root.dataset.theme = next;
  try { localStorage.setItem("theme", next); } catch (e) {}
});

/* Mobile menu */
const burger = $("#burger"), menu = $("#menu");
burger.addEventListener("click", () => {
  const open = menu.classList.toggle("open");
  burger.setAttribute("aria-expanded", open);
});
menu.addEventListener("click", e => { if (e.target.tagName === "A") { menu.classList.remove("open"); burger.setAttribute("aria-expanded", false); } });

/* Skills */
$("#skills").innerHTML = DATA.skills.map(s =>
  `<div class="sk">${esc(s.n)}<div><i data-w="${s.lvl}"></i></div></div>`).join("");

/* Projects + filters */
const cats = ["All", ...new Set(DATA.projects.map(p => p.cat))];
$("#filters").innerHTML = cats.map((c, i) => `<button aria-pressed="${i === 0}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
function drawProjects(cat) {
  $("#grid").innerHTML = DATA.projects.filter(p => cat === "All" || p.cat === cat).map(p => `
    <article class="card proj in">
      <div class="thumb">${p.img ? `<img src="${esc(p.img)}" alt="Screenshot of ${esc(p.title)}" loading="lazy">` : ""}</div>
      <div class="in"><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
      <div class="tags">${p.tech.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      <a href="${esc(p.demo)}" target="_blank" rel="noopener">Live Demo</a><a href="${esc(p.code)}" target="_blank" rel="noopener">GitHub</a></div>
    </article>`).join("");
}
$("#filters").addEventListener("click", e => {
  const b = e.target.closest("button"); if (!b) return;
  document.querySelectorAll("#filters button").forEach(x => x.setAttribute("aria-pressed", x === b));
  drawProjects(b.dataset.c);
});
drawProjects("All");

/* Certificates + lightbox */
$("#certs").innerHTML = DATA.certs.map((c, i) => `
  <article class="card cert"><h3>${esc(c.title)}</h3><small>${esc(c.issuer)} · ${esc(c.date)}</small>
  ${c.img ? `<button data-i="${i}">View credential</button>` : c.link ? `<a href="${esc(c.link)}" target="_blank" rel="noopener">View credential</a>` : ""}</article>`).join("");
const lb = $("#lb");
$("#certs").addEventListener("click", e => {
  const b = e.target.closest("button[data-i]"); if (!b) return;
  const c = DATA.certs[b.dataset.i];
  $("img", lb).src = c.img; $("img", lb).alt = c.title + " certificate";
  lb.showModal();
});
lb.addEventListener("click", e => { if (e.target === lb || e.target.id === "lbx") lb.close(); });

/* Testimonials carousel */
$("#slides").innerHTML = DATA.reviews.map((r, i) => `
  <figure class="slide${i ? "" : " on"}">
    ${r.photo ? `<img src="${esc(r.photo)}" alt="${esc(r.name)}">` : `<div class="av" aria-hidden="true">${esc(r.name.replace(/[^A-Za-z]/g, "").charAt(0) || "★")}</div>`}
    <q>${esc(r.quote)}</q><div class="stars" aria-label="${r.stars} out of 5 stars">${"★".repeat(r.stars)}${"☆".repeat(5 - r.stars)}</div>
    <figcaption><b>${esc(r.name)}</b><br><small>${esc(r.role)}</small></figcaption></figure>`).join("");
const slides = document.querySelectorAll(".slide");
let cur = 0, timer;
const show = n => { slides[cur].classList.remove("on"); cur = (n + slides.length) % slides.length; slides[cur].classList.add("on"); };
$("#prev").onclick = () => show(cur - 1);
$("#next").onclick = () => show(cur + 1);
if (!matchMedia("(prefers-reduced-motion: reduce)").matches) {
  const start = () => { timer = setInterval(() => show(cur + 1), 6000); };
  const car = $("#carousel");
  ["mouseenter", "focusin"].forEach(ev => car.addEventListener(ev, () => clearInterval(timer)));
  ["mouseleave", "focusout"].forEach(ev => car.addEventListener(ev, start));
  start();
}

/* Scroll reveal + skill bars */
const io = new IntersectionObserver(es => es.forEach(e => {
  if (!e.isIntersecting) return;
  e.target.classList.add("in");
  e.target.querySelectorAll("[data-w]").forEach(b => b.style.width = b.dataset.w + "%");
  io.unobserve(e.target);
}), { threshold: .15 });
document.querySelectorAll(".reveal").forEach(el => io.observe(el));

$("#year").textContent = new Date().getFullYear();
