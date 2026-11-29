"use strict";

const root = document.documentElement;
const preview = document.querySelector("#workspace");
const themeSwitch = document.querySelector("#theme-switch");
const scale = document.querySelector("#scale");
const roleCards = document.querySelectorAll(".role");
const storageKey = "guangmo-design-intro-theme";
const tokenStyles = getComputedStyle(root);
const graySteps = Array.from(tokenStyles)
  .filter(name => /^--gray-\d+$/.test(name))
  .sort((a, b) => Number(a.slice(7)) - Number(b.slice(7)));

function tokenValue(name) {
  return tokenStyles.getPropertyValue(name).trim().toUpperCase();
}

function showStep(name) {
  const value = tokenValue(name);
  document.querySelector("#scale-value").textContent = value;
  const uses = Array.from(roleCards)
    .filter(card => tokenValue("--" + card.dataset.token) === value)
    .map(card => card.querySelector("dt").textContent);
  document.querySelector("#scale-usage").textContent = uses.join("、");
}

for (const [index, name] of graySteps.entries()) {
  const step = document.createElement("label");
  step.className = "scale-step";
  step.style.setProperty("--sample", "var(" + name + ")");

  const radio = document.createElement("input");
  radio.type = "radio";
  radio.name = "gray-step";
  radio.value = name;
  radio.setAttribute("aria-label", "灰阶第 " + (index + 1) + " 档，" + tokenValue(name));

  const swatch = document.createElement("span");
  swatch.className = "step-color";
  step.append(radio, swatch);
  scale.append(step);
}

scale.addEventListener("change", event => showStep(event.target.value));

const geometry = document.querySelector(".geometry");
const lengthLabels = document.querySelectorAll("[data-length]");
function updateDimensions() {
  for (const label of lengthLabels) {
    label.textContent = tokenStyles.getPropertyValue(label.dataset.length).trim();
  }
  const selected = geometry.querySelector("input:checked");
  geometry.dataset.measure = selected.value;
}
geometry.querySelector(".dimensions").addEventListener("change", updateDimensions);
window.addEventListener("resize", updateDimensions);
updateDimensions();

const previewOrigin = location.protocol === "file:" ? "*" : location.origin;
function syncPreviewTheme() {
  const theme = root.classList.contains("theme-dark") ? "dark" : "light";
  preview.contentWindow?.postMessage({ type: "guangmo-preview-theme", theme }, previewOrigin);
}

function applyTheme(dark) {
  root.classList.toggle("theme-dark", dark);
  themeSwitch.querySelector("img").src = "../design/icons/phosphor/regular/" + (dark ? "sun" : "moon") + ".svg";
  themeSwitch.querySelector("span").textContent = dark ? "浅色外观" : "深色外观";
  for (const card of roleCards) {
    card.querySelector(".value").textContent = tokenValue("--" + card.dataset.token);
  }
  const checked = scale.querySelector("input:checked");
  if (checked) showStep(checked.value);
}

function chooseTheme(dark) {
  applyTheme(dark);
  try { localStorage.setItem(storageKey, dark ? "dark" : "light"); } catch {}
}

let initialDark = false;
try { initialDark = localStorage.getItem(storageKey) === "dark"; } catch {}
applyTheme(initialDark);
const inputShade = graySteps.find(name => tokenValue(name) === tokenValue("--input"));
if (inputShade) {
  scale.querySelector('input[value="' + inputShade + '"]').checked = true;
  showStep(inputShade);
}

themeSwitch.addEventListener("click", () => {
  chooseTheme(!root.classList.contains("theme-dark"));
  syncPreviewTheme();
});
preview.addEventListener("load", syncPreviewTheme);
syncPreviewTheme();
window.addEventListener("message", event => {
  if (event.source !== preview.contentWindow || event.data?.type !== "guangmo-preview-theme") return;
  if (location.protocol !== "file:" && event.origin !== location.origin) return;
  const theme = event.data.theme;
  if (theme === "dark" || theme === "light") chooseTheme(theme === "dark");
});
