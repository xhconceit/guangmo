"use strict";

const root = document.documentElement;
const preview = document.querySelector("#workspace");
const motionPreview = document.querySelector("#motion-preview");
const themeSwitch = document.querySelector("#theme-switch");
const scale = document.querySelector("#scale");
const colorLabels = document.querySelectorAll("[data-color]");
const storageKey = "guangmo-design-intro-theme";
const grayLevelByColor = new Map();

function tokenValue(name) {
  return getComputedStyle(root).getPropertyValue(name).trim().toUpperCase();
}

function updateTokenExamples() {
  // 计算样式给出当前值，原始声明保留语义 token 引用的变量名。
  const sheet = document.getElementById("shared-tokens").sheet;
  let declarations;
  try {
    declarations = Array.from(sheet?.cssRules ?? [])
      .filter(rule => rule.type === CSSRule.STYLE_RULE && root.matches(rule.selectorText))
      .reverse()
      .map(rule => rule.style);
  } catch (error) {
    if (error.name !== "SecurityError") throw error; // 本地文件可能只允许读取计算样式。
  }
  const computed = getComputedStyle(root);
  for (const row of document.querySelectorAll(".token-examples tbody tr")) {
    const name = row.querySelector("code").textContent;
    row.querySelector("[data-token-value]").textContent = computed.getPropertyValue(name).trim() || "—";
    const source = row.querySelector("[data-token-source]");
    if (source) {
      const declared = declarations?.find(style => style.getPropertyValue(name))?.getPropertyValue(name);
      const alias = /^var\(\s*(--[\w-]+)\s*\)$/.exec(declared?.trim() ?? "");
      source.textContent = alias?.[1] ?? (declarations ? "—" : "浏览器未开放来源");
    }
  }
}

const colorUses = {
  "--surface": "对话画布",
  "--sidebar": "侧栏底色",
  "--outer": "工作台外底色",
  "--input": "输入区底色",
  "--bubble": "用户气泡底色",
  "--panel": "卡片底色",
  "--popup-bg": "弹层底色",
  "--selected": "导航选中项",
  "--hover": "悬停底色",
  "--track-bg": "滑块和进度条的未填充轨道",
  "--tab-bg": "标签组底色",
  "--pressed-bg": "普通控件按下底色",
  "--pressed-strong-bg": "强调控件按下底色",
  "--scrollbar-thumb": "滚动条滑块",
  "--text": "标题与回答正文",
  "--secondary": "对话输入提示、辅助文字",
  "--muted": "作者署名、次要说明",
  "--line": "分隔线",
  "--input-line": "输入框边线",
  "--strong": "主按钮底色",
  "--on-strong": "主按钮文字与图标",
  "--focus": "键盘焦点环",
  "--secondary-bg": "次按钮底色",
  "--avatar-bg": "头像底色",
  "--reference-highlight-bg": "引用高亮",
  "--disabled-foreground": "禁用文字与图标",
  "--disabled-bg": "禁用按钮底色",
  "--disabled-border": "禁用控件边线",
  "--disabled-input-bg": "禁用输入框底色",
  "--switch-disabled-on-bg": "禁用开关底色（开启时）"
};

function readThemeUses(dark) {
  const wasDark = root.classList.contains("theme-dark");
  root.classList.toggle("theme-dark", dark);
  const byColor = new Map();
  for (const [name, use] of Object.entries(colorUses)) {
    const color = tokenValue(name);
    if (!byColor.has(color)) byColor.set(color, []);
    byColor.get(color).push(use);
  }
  root.classList.toggle("theme-dark", wasDark);
  return byColor;
}

function renderGrayScale() {
  const graySteps = Array.from(getComputedStyle(root))
    .filter(name => /^--gray-\d+$/.test(name))
    .sort((a, b) => Number(a.slice(7)) - Number(b.slice(7)));
  if (!graySteps.length) {
    document.getElementById("scale-description").textContent = "共享设计样式未加载。请通过项目根目录的本地 HTTP 服务打开本页，再查看灰阶和尺寸。";
    return;
  }
  const themeUses = [
    ["浅色", readThemeUses(false)],
    ["深色", readThemeUses(true)]
  ];
  document.getElementById("gray-step-count").textContent = `，共 ${graySteps.length} 档`;
  for (const name of graySteps) {
    const grayLevel = name.slice("--gray-".length);
    const color = tokenValue(name);
    grayLevelByColor.set(color, grayLevel);

    const step = document.createElement("li");
    step.style.setProperty("--sample", "var(" + name + ")");
    const level = document.createElement("strong");
    level.textContent = grayLevel;
    step.append(level, color);
    const uses = document.createElement("dl");
    for (const [theme, usesByColor] of themeUses) {
      const term = document.createElement("dt");
      term.textContent = theme;
      const description = document.createElement("dd");
      description.textContent = usesByColor.get(color)?.join("、") ?? "未分配";
      uses.append(term, description);
    }
    step.append(uses);
    scale.append(step);
  }
}

function measureSizes(matches) {
  const tokenStyles = getComputedStyle(root);
  const bySize = new Map();
  for (const name of Array.from(tokenStyles).filter(matches)) {
    const value = tokenStyles.getPropertyValue(name).trim();
    if (!bySize.has(value)) bySize.set(value, []);
    bySize.get(value).push(name);
  }
  return Array.from(bySize).sort(([a], [b]) => parseFloat(a) - parseFloat(b));
}

function renderRadiusScale(uses) {
  const radiusScale = document.getElementById("radius-scale");
  for (const [value, names] of measureSizes(name => Object.hasOwn(uses, name))) {
    for (const name of names) {
      const isPill = name === "--radius-round";
      const step = document.createElement("div");
      step.style.setProperty("--sample", "var(" + name + ")");
      if (isPill) step.classList.add("pill-step");
      const size = document.createElement("dt");
      size.textContent = name.slice("--radius-".length) + " · " + (isPill ? "胶囊形" : value);
      const usage = document.createElement("dd");
      usage.textContent = uses[name];
      step.append(size, usage);
      radiusScale.append(step);
    }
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

function renderSpacingScale() {
  const spacingScale = document.getElementById("spacing-scale");
  for (const [value, names] of measureSizes(name => /^--space-\d+$/.test(name))) {
    const size = document.createElement("dt");
    size.textContent = value;
    size.style.setProperty("--sample", "var(" + names[0] + ")");
    const usage = document.createElement("dd");
    usage.textContent = names.map(name => spacingUses[name]).filter(Boolean).join("、");
    spacingScale.append(size, usage);
  }
}

const radiusUses = {
  "--radius-xs": "临时提示",
  "--radius-sm": "弹出菜单",
  "--radius-md": "常规按钮、工作区面板和导航选中底色",
  "--radius-lg": "项目卡片和多行文本框",
  "--radius-xl": "对话输入区外框",
  "--radius-round": "胶囊形发送按钮和圆形控件"
};

const lengthLabels = document.querySelectorAll("[data-length]");
function updateDimensions() {
  for (const label of lengthLabels) {
    label.textContent = getComputedStyle(label).getPropertyValue(label.dataset.length).trim();
  }
}
window.addEventListener("resize", updateDimensions);

const previewOrigin = location.protocol === "file:" ? "*" : location.origin;
function syncPreviewTheme() {
  const theme = root.classList.contains("theme-dark") ? "dark" : "light";
  for (const frame of [preview, motionPreview]) {
    frame.contentWindow?.postMessage({ type: "guangmo-preview-theme", theme }, previewOrigin);
  }
}

function applyTheme(dark) {
  root.classList.toggle("theme-dark", dark);
  updateTokenExamples();
  themeSwitch.querySelector("img").src = "../design/icons/phosphor/regular/" + (dark ? "sun" : "moon") + ".svg";
  themeSwitch.querySelector("span").textContent = dark ? "浅色外观" : "深色外观";
  for (const label of colorLabels) {
    const color = tokenValue(label.dataset.color);
    const level = grayLevelByColor.get(color);
    label.textContent = level === undefined ? color : `${level} 档 · ${color}`;
  }
  syncPreviewTheme();
}

function chooseTheme(dark) {
  applyTheme(dark);
  try { localStorage.setItem(storageKey, dark ? "dark" : "light"); } catch {}
}

let initialDark = false;
try { initialDark = localStorage.getItem(storageKey) === "dark"; } catch {}
root.classList.toggle("theme-dark", initialDark);
// 在首次渲染时读取已应用的样式，Safari 在此之前可能还读不到自定义属性。
requestAnimationFrame(() => {
  renderGrayScale();
  renderSpacingScale();
  renderRadiusScale(radiusUses);
  updateDimensions();
  applyTheme(root.classList.contains("theme-dark"));
});

for (const button of [themeSwitch, document.querySelector("#motion-theme")]) {
  button.addEventListener("click", () => {
    window.animateTheme(button, () => chooseTheme(!root.classList.contains("theme-dark")));
  });
}
preview.addEventListener("load", syncPreviewTheme);
motionPreview.addEventListener("load", syncPreviewTheme);
window.addEventListener("message", event => {
  if (event.source !== preview.contentWindow || event.data?.type !== "guangmo-preview-theme") return;
  if (location.protocol !== "file:" && event.origin !== location.origin) return;
  const theme = event.data.theme;
  if (theme === "dark" || theme === "light") chooseTheme(theme === "dark");
});
