"use strict";

const root = document.documentElement;
const preview = document.querySelector("#workspace");
const themeSwitch = document.querySelector("#theme-switch");
const scale = document.querySelector("#scale");
const colorLabels = document.querySelectorAll("[data-color]");
const storageKey = "guangmo-design-intro-theme";
const tokenStyles = getComputedStyle(root);
const tokenNames = Array.from(tokenStyles);
const graySteps = tokenNames
  .filter(name => /^--gray-\d+$/.test(name))
  .sort((a, b) => Number(a.slice(7)) - Number(b.slice(7)));

function tokenValue(name) {
  return tokenStyles.getPropertyValue(name).trim().toUpperCase();
}

const grayLevelByColor = new Map();
for (const name of graySteps) {
  const grayLevel = name.slice("--gray-".length);
  const color = tokenValue(name);
  grayLevelByColor.set(color, grayLevel);

  const step = document.createElement("li");
  step.style.setProperty("--sample", "var(" + name + ")");
  const level = document.createElement("strong");
  level.textContent = grayLevel;
  step.append(level, color);
  scale.append(step);
}

function measureSizes(pattern) {
  const bySize = new Map();
  for (const name of tokenNames.filter(name => pattern.test(name))) {
    const value = tokenStyles.getPropertyValue(name).trim();
    if (!bySize.has(value)) bySize.set(value, []);
    bySize.get(value).push(name);
  }
  return Array.from(bySize).sort(([a], [b]) => parseFloat(a) - parseFloat(b));
}

function renderRadiusScale(uses) {
  const radiusScale = document.getElementById("radius-scale");
  for (const [value, names] of measureSizes(/^--radius-/)) {
    const isPill = names.includes("--radius-round");
    const step = document.createElement("div");
    step.style.setProperty("--sample", "var(" + names[0] + ")");
    if (isPill) step.classList.add("pill-step");
    const size = document.createElement("dt");
    size.textContent = isPill ? "胶囊形" : value;
    const usage = document.createElement("dd");
    usage.textContent = names.map(name => uses[name]).filter(Boolean).join("、");
    step.append(size, usage);
    radiusScale.append(step);
  }
}

const spacingUses = {
  "--space-1": "日历日期间距",
  "--space-2": "项目卡片间距",
  "--space-3": "会话列表项左右内距",
  "--space-4": "项目卡片内距",
  "--space-5": "两条回复建议的间距",
  "--space-6": "欢迎语与输入框的间距",
  "--space-7": "阅读正文底部留白",
  "--space-8": "新对话区域底部留白"
};

const spacingScale = document.getElementById("spacing-scale");
for (const [value, names] of measureSizes(/^--space-\d+$/)) {
  const size = document.createElement("dt");
  size.textContent = value;
  size.style.setProperty("--sample", "var(" + names[0] + ")");
  const usage = document.createElement("dd");
  usage.textContent = names.map(name => spacingUses[name]).filter(Boolean).join("、");
  spacingScale.append(size, usage);
}

renderRadiusScale({
  "--radius-sm": "临时提示",
  "--radius-md": "弹出菜单",
  "--radius-button": "常规按钮",
  "--radius-panel": "工作区面板",
  "--radius-nav": "导航选中底色",
  "--radius-lg": "项目卡片",
  "--radius-composer": "对话输入框",
  "--radius-round": "发送按钮"
});

const lengthLabels = document.querySelectorAll("[data-length]");
function updateDimensions() {
  for (const label of lengthLabels) {
    label.textContent = tokenStyles.getPropertyValue(label.dataset.length).trim();
  }
}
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
  for (const label of colorLabels) {
    const color = tokenValue(label.dataset.color);
    const level = grayLevelByColor.get(color);
    label.textContent = level === undefined ? color : `${level} 档 · ${color}`;
  }
}

function chooseTheme(dark) {
  applyTheme(dark);
  try { localStorage.setItem(storageKey, dark ? "dark" : "light"); } catch {}
}

let initialDark = false;
try { initialDark = localStorage.getItem(storageKey) === "dark"; } catch {}
applyTheme(initialDark);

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
