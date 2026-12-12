/* EDIT GUIDE (main.js)
   Edit the DATA block below: skills, projects, certificates and testimonials.
   - Add a project: copy one object in "projects", change it. "cat" creates the filter buttons automatically.
   - Add images in assets/ and put the path in "img" (leave "" for a gradient placeholder).
   - Skills are plain tags (add or remove names). Leave demo/code empty to hide those links. */
const DATA = {
  skills: ["QuickBooks Online","QuickBooks Desktop","Odoo","Bookkeeping","Financial Accounting","U.S. GAAP","Bank & Credit Card Reconciliation","Accounts Payable & Receivable","General Ledger","Journal Entries","Month-End Closing","Financial Reporting","Financial Modelling","FP&A","Budgeting & Forecasting","Microsoft Excel","Google Sheets","SAP ERP (ECC MDM)","GST & Income Tax"],
  projects: [
    {title:"QuickBooks & Odoo: Bookkeeping, Transactions and Reconciliation", cat:"Bookkeeping",
     desc:"Ran structured bookkeeping workflows in QuickBooks Online, QuickBooks Desktop and Odoo: recording and categorising transactions, managing accounts payable and receivable, reconciling bank and credit card accounts, posting journal entries and keeping the General Ledger and Chart of Accounts accurate. Supported month-end closing and financial reporting, and tracked daily payments in Google Sheets.",
     tech:["QuickBooks Online","QuickBooks Desktop","Odoo","Excel","Google Sheets"], img:"", demo:"", code:""},
    {title:"Workplace Vending Business Model, Jamaica (Upwork client)", cat:"Financial Modelling",
     desc:"Built an integrated Excel financial model for a workplace vending machine business: revenue forecasts from employee numbers, purchase rates, product mix and installation schedules, with Conservative, Base and Optimistic scenarios. Includes Profit & Loss, Cash Flow and Balance Sheet projections, break-even and machine-level profitability, and funding and loan repayment analysis. Uses sample data and illustrative assumptions.",
     tech:["Excel","Financial Modelling","Scenario Planning","FP&A"], img:"", demo:"", code:""}
  ],
  certs: [
    {title:"Tally", issuer:"NASBA", date:"", link:"", img:""},
    {title:"SAP MDM", issuer:"SHRM", date:"", link:"", img:""},
    {title:"QuickBooks Online", issuer:"NASBA", date:"", link:"", img:""},
    {title:"Computer & MS Office", issuer:"Jodhpur Institute of Technology", date:"", link:"", img:""}
  ],
  reviews: [
    {name:"Jake Carpenter, CPA", role:"CPA Firm", quote:"Mahaveer has a strong understanding of accounting and financial operations. His attention to detail, problem-solving ability, and commitment to accuracy make him a reliable professional. He consistently focuses on delivering quality work and improving processes.", stars:5, photo:""}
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
$("#skills").innerHTML = `<div class="tags">${DATA.skills.map(s => `<span>${esc(s)}</span>`).join("")}</div>`;

/* Projects + filters */
const cats = ["All", ...new Set(DATA.projects.map(p => p.cat))];
$("#filters").innerHTML = cats.map((c, i) => `<button aria-pressed="${i === 0}" data-c="${esc(c)}">${esc(c)}</button>`).join("");
function drawProjects(cat) {
  $("#grid").innerHTML = DATA.projects.filter(p => cat === "All" || p.cat === cat).map(p => `
    <article class="card proj in">
      <div class="thumb">${p.img ? `<img src="${esc(p.img)}" alt="Screenshot of ${esc(p.title)}" loading="lazy">` : ""}</div>
      <div class="in"><h3>${esc(p.title)}</h3><p>${esc(p.desc)}</p>
      <div class="tags">${p.tech.map(t => `<span>${esc(t)}</span>`).join("")}</div>
      ${p.demo ? `<a href="${esc(p.demo)}" target="_blank" rel="noopener">Live Demo</a>` : ""}${p.code ? `<a href="${esc(p.code)}" target="_blank" rel="noopener">GitHub</a>` : ""}</div>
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
  <article class="card cert"><h3>${esc(c.title)}</h3><small>${esc(c.issuer)}${c.date ? " · " + esc(c.date) : ""}</small>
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
if (slides.length < 2) document.querySelector(".ctrl").hidden = true;
if (slides.length > 1 && !matchMedia("(prefers-reduced-motion: reduce)").matches) {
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
