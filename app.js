import { content } from "./content.js";
import { ui } from "./i18n.js";

const KEYS = { body: "mx5.body", lang: "mx5.lang" };
const DEFAULTS = { body: "nc", lang: "ru" };

let state = {
  body: localStorage.getItem(KEYS.body) || DEFAULTS.body,
  lang: localStorage.getItem(KEYS.lang) || DEFAULTS.lang,
};

export function getState() { return { ...state }; }
export function setState(patch) {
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

function renderNav(t) {
  return ["faq", "service", "links", "manuals"]
    .map((k) => `<a href="#${k}">${esc(t.nav[k])}</a>`).join("");
}

function renderFaq(items = [], t) {
  const body = items.map((it) =>
    `<details class="faq"><summary>${esc(it.q)}</summary><div class="faq-a">${it.a}</div></details>`
  ).join("");
  return `<section id="faq"><h2>${esc(t.sections.faq)}</h2>${body}</section>`;
}

function renderService(data = {}, t) {
  const intro = data.intro ? `<p class="intro">${esc(data.intro)}</p>` : "";
  const tables = (data.tables || []).map((tb) => {
    const head = `<tr>${tb.columns.map((c) => `<th>${esc(c)}</th>`).join("")}</tr>`;
    const rows = tb.rows.map((r) => `<tr>${r.map((c) => `<td>${esc(c)}</td>`).join("")}</tr>`).join("");
    return `<h3>${esc(tb.title)}</h3><div class="table-wrap"><table><thead>${head}</thead><tbody>${rows}</tbody></table></div>`;
  }).join("");
  return `<section id="service"><h2>${esc(t.sections.service)}</h2>${intro}${tables}</section>`;
}

function renderLinks(items = [], t) {
  const cards = items.map((l) =>
    `<a class="card link" href="${esc(l.url)}" target="_blank" rel="noopener">
       <div class="card-title">${esc(l.title)} <span class="ext">${esc(t.externalNote)}</span></div>
       <div class="card-desc">${esc(l.description)}</div></a>`
  ).join("");
  return `<section id="links"><h2>${esc(t.sections.links)}</h2><div class="grid">${cards}</div></section>`;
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
  return `<section id="manuals"><h2>${esc(t.sections.manuals)}</h2><div class="grid">${cards}</div></section>`;
}

function render() {
  syncActive();
  const t = ui[state.lang];
  const c = (content[state.body] && content[state.body][state.lang]) || {};
  document.getElementById("mainnav").innerHTML = renderNav(t);
  document.getElementById("tagline").textContent = t.tagline;
  document.getElementById("foot-note").textContent = t.footer;
  document.getElementById("app").innerHTML =
    renderFaq(c.faq, t) + renderService(c.service, t) + renderLinks(c.links, t) + renderManuals(c.manuals, t);
}

document.getElementById("body-switcher").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (b) setState({ body: b.dataset.body });
});
document.getElementById("lang-switcher").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (b) setState({ lang: b.dataset.lang });
});

render();
