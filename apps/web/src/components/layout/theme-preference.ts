const storageKey = "guangmo-theme";

// 在首屏 HTML 的 head 中同步执行，使首帧就使用保存的主题。
export const restoreThemeScript = `
  try {
    document.documentElement.classList.toggle("theme-dark", localStorage.getItem("${storageKey}") === "dark");
  } catch {
    // 存储不可用时沿用页面默认的浅色。
  }
`;

export function toggleTheme() {
  const isDark = document.documentElement.classList.toggle("theme-dark");
  try {
    localStorage.setItem(storageKey, isDark ? "dark" : "light");
  } catch {
    // 存储受限时，当前页面仍可切换主题。
  }
}
