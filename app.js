const KEYS = { body: "mx5.body", lang: "mx5.lang" };
const DEFAULTS = { body: "nc", lang: "ru" };

let state = {
  body: localStorage.getItem(KEYS.body) || DEFAULTS.body,
  lang: localStorage.getItem(KEYS.lang) || DEFAULTS.lang,
};

function getState() { return { ...state }; }
function setState(patch) {
  state = { ...state, ...patch };
  if (patch.body) localStorage.setItem(KEYS.body, patch.body);
  if (patch.lang) localStorage.setItem(KEYS.lang, patch.lang);
  render();
}

function syncActive() {
  document.querySelectorAll("#body-switcher button").forEach((b) =>
    b.classList.toggle("active", b.dataset.body === state.body));
  document.querySelectorAll("#lang-switcher button").forEach((b) =>
    b.classList.toggle("active", b.dataset.lang === state.lang));
  document.documentElement.lang = state.lang;
}

const esc = (s) => String(s).replace(/[&<>"]/g, (c) =>
  ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;" }[c]));

const ICONS = { service: "🔧", parts: "🔩", tuning: "🏁", shops: "🛒", links: "🔗", manuals: "📖", faq: "❓" };
const TAGS = { service: "MAINTENANCE", parts: "PART NUMBERS", tuning: "TUNING", shops: "SHOPS", links: "LINKS", manuals: "MANUALS", faq: "FAQ" };
const ORDER = ["service", "parts", "tuning", "shops", "links", "manuals", "faq"];

function hasSection(c, k) {
  if (k === "service") return !!(c.service && (c.service.tables || []).length);
  if (k === "parts") return !!(c.parts && (c.parts.tables || []).length);
  if (k === "tuning") return !!(c.tuning && (c.tuning.mods || []).length);
  return (c[k] || []).length > 0; // shops, links, manuals, faq
}

function visibleSections(c) {
  return ORDER.filter((k) => hasSection(c, k));
}

function renderNav(t, c) {
  return visibleSections(c)
    .map((k) => `<a href="#${k}" data-tab="${k}"><span class="nav-ic">${ICONS[k]}</span>${esc(t.nav[k])}</a>`).join("");
}

function sectionHead(k, t) {
  return `<div class="sec-head">
      <div class="sec-tag">// ${TAGS[k]}</div>
      <h2><span class="sec-ic">${ICONS[k]}</span>${esc(t.sections[k])}</h2>
    </div>`;
}

// A titled spec card wrapping a multi-column table.
function specCard(tb) {
  const head = `<tr>${tb.columns.map((c) => `<th>${esc(c)}</th>`).join("")}</tr>`;
  const rows = (tb.rows || []).map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("");
  return `<div class="spec-card">
      <div class="spec-cardhead"><span class="dot"></span>${esc(tb.title)}</div>
      <div class="table-wrap"><table><thead>${head}</thead><tbody>${rows}</tbody></table></div>
    </div>`;
}

function renderHero(t) {
  const gen = state.body.toUpperCase();
  const h = t.hero;
  const img = state.body === "nd" ? "assets/img/nd_header.png" : "assets/img/nc_header.png";
  return `<section class="hero" id="top" style="--hero-img:url('${img}')">
      <span class="hero-watermark" aria-hidden="true">${gen}</span>
      <div class="hero-inner">
        <div class="hero-kicker">${esc(h.kicker)}</div>
        <h1 class="hero-title">Mazda MX-5 ${gen}</h1>
        <p class="hero-sub">${esc(h.sub[state.body])}</p>
      </div>
    </section>`;
}

function renderFaq(items = [], t) {
  const body = items.map((it) =>
    `<div class="faq-card"><div class="faq-q">${esc(it.q)}</div><div class="faq-a">${it.a}</div></div>`
  ).join("");
  return `<section id="faq">${sectionHead("faq", t)}<div class="faq-grid">${body}</div></section>`;
}

function renderService(data = {}, t) {
  const intro = data.intro ? `<p class="intro">${esc(data.intro)}</p>` : "";
  const tables = (data.tables || []).map(specCard).join("");
  return `<section id="service">${sectionHead("service", t)}${intro}${tables}</section>`;
}

function renderParts(data = {}, t) {
  const tables = (data.tables || []);
  if (!tables.length) return "";
  const body = tables.map(specCard).join("");
  return `<section id="parts">
      <details class="parts-block">
        <summary>
          <div class="sec-tag">// ${TAGS.parts}</div>
          <span class="summary-title"><span class="sec-ic">${ICONS.parts}</span>${esc(t.sections.parts)}</span>
          <span class="parts-hint">${esc(t.partsHint)}</span>
        </summary>
        <div class="parts-body">${body}</div>
      </details></section>`;
}

function renderLinks(items = [], t) {
  const cards = items.map((l) =>
    `<a class="card link" href="${esc(l.url)}" target="_blank" rel="noopener">
       <div class="card-title">${esc(l.title)} <span class="ext">${esc(t.externalNote)}</span></div>
       <div class="card-desc">${esc(l.description)}</div></a>`
  ).join("");
  return `<section id="links">${sectionHead("links", t)}<div class="grid">${cards}</div></section>`;
}

function renderManuals(items = [], t) {
  const cards = items.map((m) => {
    const soon = (!m.url || m.status === "soon");
    const inner = `<div class="card-title">${esc(m.title)}${soon ? ` <span class="badge">${esc(t.soon)}</span>` : ` <span class="ext">${esc(t.externalNote)}</span>`}</div>
       <div class="card-desc">${esc(m.description)}</div>`;
    return soon
      ? `<div class="card manual soon">${inner}</div>`
      : `<a class="card manual" href="${esc(m.url)}" target="_blank" rel="noopener">${inner}</a>`;
  }).join("");
  return `<section id="manuals">${sectionHead("manuals", t)}<div class="grid">${cards}</div></section>`;
}

function renderShops(items = [], t) {
  const cards = items.map((s) =>
    `<a class="card link" href="${esc(s.url)}" target="_blank" rel="noopener">
       <div class="card-title">${esc(s.title)} <span class="ext">${esc(t.externalNote)}</span></div>
       <div class="card-desc">${esc(s.description)}</div></a>`
  ).join("");
  return `<section id="shops">${sectionHead("shops", t)}<div class="grid">${cards}</div></section>`;
}

function renderTuning(data = {}, t) {
  const intro = data.intro ? `<p class="intro">${esc(data.intro)}</p>` : "";
  const cards = (data.mods || []).map((m) => {
    const head = m.url
      ? `<a class="card-title" href="${esc(m.url)}" target="_blank" rel="noopener">${esc(m.title)} <span class="ext">${esc(t.externalNote)}</span></a>`
      : `<div class="card-title">${esc(m.title)}</div>`;
    return `<div class="card">${head}<div class="card-desc">${m.description}</div></div>`;
  }).join("");
  return `<section id="tuning">${sectionHead("tuning", t)}${intro}<div class="grid">${cards}</div></section>`;
}

let spy = null;
function setupScrollSpy() {
  if (spy) spy.disconnect();
  const links = Array.from(document.querySelectorAll(".tabs a"));
  const byId = new Map(links.map((a) => [a.dataset.tab, a]));
  const sections = Array.from(document.querySelectorAll("main section[id]"));
  const setActive = (id) => links.forEach((a) => a.classList.toggle("active", a.dataset.tab === id));
  if (links[0]) setActive(links[0].dataset.tab);
  spy = new IntersectionObserver((entries) => {
    const visible = entries.filter((e) => e.isIntersecting)
      .sort((a, b) => a.boundingClientRect.top - b.boundingClientRect.top);
    if (visible[0]) { const a = byId.get(visible[0].target.id); if (a) setActive(visible[0].target.id); }
  }, { rootMargin: "-140px 0px -65% 0px", threshold: 0 });
  sections.forEach((s) => spy.observe(s));
}

function render() {
  syncActive();
  const t = ui[state.lang];
  const c = (content[state.body] && content[state.body][state.lang]) || {};
  document.getElementById("mainnav").innerHTML = renderNav(t, c);
  document.getElementById("hero").innerHTML = renderHero(t);
  document.getElementById("foot-left").textContent = `MX-5 Wiki · ${state.body.toUpperCase()} · ${state.lang.toUpperCase()}`;
  document.getElementById("foot-right").textContent = t.footerRight;
  document.getElementById("app").innerHTML =
    renderService(c.service, t) + renderParts(c.parts, t) + renderTuning(c.tuning, t) + renderShops(c.shops, t) +
    renderLinks(c.links, t) + renderManuals(c.manuals, t) + renderFaq(c.faq, t);
  setupScrollSpy();
}

document.getElementById("body-switcher").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (b) setState({ body: b.dataset.body });
});
document.getElementById("lang-switcher").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (b) setState({ lang: b.dataset.lang });
});

render();
