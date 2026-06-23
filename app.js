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

function render() {
  syncActive();
  // Заглушка — заменяется в Task 5
  document.getElementById("app").textContent = `${state.body} / ${state.lang}`;
}

document.getElementById("body-switcher").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (b) setState({ body: b.dataset.body });
});
document.getElementById("lang-switcher").addEventListener("click", (e) => {
  const b = e.target.closest("button"); if (b) setState({ lang: b.dataset.lang });
});

render();
