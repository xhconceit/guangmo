# 广莫设计规范

广莫是一个平静、留白充足的个人 Agent 工作台。用户可以修改、拒绝或暂停建议，避免用排行榜、连续打卡或惩罚性提醒推动使用。

## 基础设计

### 设计变量分层

广莫的共享变量按「基础 token → 语义 token」组织。基础 token 保存可复用的取值或档位，如灰阶、字号、间距、圆角和时长。语义 token 按用途命名，引用或组合基础值。正式 Web、交互原型与设计系统展示页共用一份定义。[共用设计变量](../apps/web/src/app/tokens.css) · [查看变量示例](../docs/广莫设计系统.html#tokens)

组件优先使用已有的语义 token。例如正文和输入文字都使用 `--text-body`。调整某个角色的字号时更新它的映射，调整基础字号时检查引用该档位的所有角色。正式 Web 的 Tailwind 工具类可直接引用共享变量，例如 `rounded-(--radius-md)` 和 `gap-(--space-3)`。

布局使用 `--panel-gap`、`--conversation-width` 等用途变量。普通局部间距没有对应角色时，可直接从 `--space-1` 至 `--space-8` 选取。控件专有尺寸按所属控件命名，如 `--switch-width`。色板展示基础尺度时直接读取各档变量。

亮暗主题分别给同一颜色角色赋值，如输入区的 `--input` 在浅色引用 `--gray-150`，在深色引用 `--gray-900`。切换主题时在根元素上切换 `theme-dark` 类，组件继续读取同一个用途变量。

### 动效

动效时长按毫秒数命名，组件和脚本直接引用同一组档位。控件变色用 `--duration-150`，上下文菜单显隐和标签切换共用 `--duration-200` 与 `--ease-popup`。单选圆点放大用 `--duration-220`，复选框勾线用 `--duration-240`，主题扩散用 `--duration-400` 和 `--ease-theme`。

模态弹窗、自定义下拉选择和日期面板共用收起时的缩放比例 `--scale-dialog-closed`。打开时从该比例放大到原尺寸并淡入，使用 `--duration-300` 和 `--ease-popup`。关闭时缩回该比例并淡出，使用 `--duration-250` 和 `--ease-dialog-exit`。进退场的垂直位移均为 `--dialog-travel-y`。[操作示例与当前取值](../docs/广莫设计系统.html#motion)

模态弹窗以自身中心缩放，向下展开、向上收回，遮罩在原位同步淡入淡出。下拉选择和日期面板从触发控件向外展开，关闭时向控件收回。面板在控件下方时向下展开，在上方时向上展开，两种位置都不显示遮罩。

### 圆角

圆角按大小选档，同一档可用于多种组件。[圆角展示](../docs/广莫设计系统.html#shapes)

| 档位 | 半径 | 常见用途 |
| --- | --- | --- |
| `--radius-xs` | 12px | 临时提示 |
| `--radius-sm` | 16px | 菜单、弹窗 |
| `--radius-md` | 20px | 常规按钮、导航项、工作区面板 |
| `--radius-lg` | 24px | 项目卡片、多行文本框 |
| `--radius-xl` | 56px | 对话输入区外框 |
| `--radius-round` | 完全圆角 | 胶囊、圆形控件 |

### 颜色与层次

界面以中性黑白灰为主，用浅分隔线区分相邻区域。输入控件用 `--input`，主对话中用户发出的气泡用 `--bubble`，进度条和滑块未填充的轨道共用 `--track-bg`。三者可以独立调色。标签组容器的常驻底色用 `--tab-bg`，指针悬停用 `--hover`，选中项用 `--selected`。

### 字体与排版

界面使用系统无衬线字体。标题按内容层级选用 `h1` 至 `h6`，包括新对话欢迎语在内的页面主标题使用 `h1`。标题统一取半粗体（`--weight-semibold`）。[查看排版示例](../docs/广莫设计系统.html#typography)

| 角色 | 用途 | 字号 | 语义 token |
| --- | --- | --- | --- |
| Heading / XXL | h1 | 28px | `--text-heading-xxl` |
| Heading / XL | h2 | 22px | `--text-heading-xl` |
| Heading / L | h3 | 20px | `--text-heading-l` |
| Heading / M | h4 | 18px | `--text-heading-m` |
| Heading / S | h5 | 16px | `--text-heading-s` |
| Heading / XS | h6 | 14px | `--text-heading-xs` |
| Body | 对话回复、阅读正文、输入文字 | 16px | `--text-body` |
| Label | 按钮、表单标签及其他控件标签 | 14px | `--text-label` |
| Detail | 作者署名、时间、图注及辅助说明 | 12px | `--text-detail` |
| Heading / XXXL | 可选展示标题 | 32px | `--text-heading-xxxl` |
| Heading / XXXXL | 可选展示标题 | 36px | `--text-heading-xxxxl` |

正文和辅助说明使用常规字重，控件标签使用中等字重。展示标题可按版面选用扩展字号，同时保留对应的 HTML 标题层级。[HTML 元素与排版角色的映射](../apps/web/src/app/typography.css)

行高使用 Tailwind 的原生档位。标题取 `--leading-tight`（1.25 倍），常规正文、输入、控件标签和辅助说明取 `--leading-normal`（1.5 倍），长文和对话回复取 `--leading-loose`（2 倍）。[Tailwind 默认主题](https://github.com/tailwindlabs/tailwindcss/blob/main/packages/tailwindcss/theme.css)

Code 用于代码和色值等需要逐字符辨认的内容，字体取 `--font-code`。日历日期、进度百分比等需要数字对齐的内容保留所在角色的字号和字体，用 `font-variant-numeric: var(--numeric-tabular)` 保持数字等宽。

### 图标

功能图标统一使用 Phosphor，保留原始比例和方向。品牌标志见[品牌说明](README.md)。

### 间距

常规间距优先取 4px 的倍数，如 8px、12px、16px 和 24px。同组元素靠近，独立区块之间多留白。

### 页面布局

界面面向桌面浏览器。左侧图标栏和展开的会话列表分别使用 `--rail-width` 和 `--conversation-list-width`。阅读区和表单限制行宽，多栏工作区可充分利用横向空间。

对话中的滚动和输入区定位见[对话页面规范](../docs/对话页面规范.md#已确认要求)。

## 控件与反馈

### 按钮

次级按钮（`secondary`）使用 `--secondary-bg` 底色，悬停时只改变底色。文本按钮（`ghost`）默认透明，文字使用正文色。鼠标按住按钮时显示按下态。

文字按钮默认保留 1px 透明边框，禁用时边框使用 `--disabled-border`。

图标按钮（`IconButton`）默认点击区为 36 × 36px。`size` 控制其中的 SVG 图标大小，`sm` 为 18px，默认的 `md` 为 20px。两档共用相同的点击区。

### 文本输入

输入法组词时保留候选词操作。

- **普通多行编辑器**用 Enter 换行，用户可手动调高。
- **自适应文本框**随内容增高或缩回，达到高度上限后在框内滚动。

### 提交反馈

| 状态 | 操作处的反馈 |
| --- | --- |
| 提交中 | 原位提示进度，阻止重复提交。 |
| 成功 | 就地提示成功。 |
| 出错 | 保留输入，说明原因和修正方式。 |

### 点击与禁用

主导航入口的点击区为 44px，普通按钮的最小高度为 36px。相邻点击区互不重叠，状态切换时保持位置和尺寸。

组件库在按钮、表单控件和标签页自身的示例中展示禁用态。反馈和数据展示示例只提供可用的演示操作。禁用后保留名称、当前值和已有选中状态，关闭操作和悬停反馈。

### 主题与系统偏好

- **主题切换**　首次访问默认使用浅色。用户选择的主题保存在本地，刷新时在首次绘制前恢复。浏览器不支持主题扩散时直接切换。
- **减少动态效果**　跳过非必要动画，直接呈现最终状态。弹窗及其遮罩、下拉选择和日期面板均立即显示或隐藏。
- **磨砂浮层**　弹窗、菜单和日期选择面板共用 `--popup-glass-bg`（80% 不透明的底色）与 `--popup-glass-blur`（5px 背景模糊）。用户选择减少透明效果，或浏览器不支持背景模糊时，回退到实色 `--popup-bg`。模态弹窗后面的遮罩独立使用 `--dialog-backdrop-bg` 和 `--dialog-backdrop-blur`。

## 验收要求

### 键盘

- 用 Tab 按顺序走完流程，检查焦点与选中态能否同时辨认。
- 单行文本框（含搜索）和独立多行文本框沿用无焦点描边的设计。
- 选择控件支持键盘操作和标签点击，开关整行可点，滑块支持方向键。

### 读屏

- **按钮**　纯图标按钮提供 `aria-label`。有文字按钮的装饰图标不单独获得焦点。
- **导航与禁用状态**　当前页使用 `aria-current="page"`，禁用操作设置 `disabled`。
- **选择控件**　复选框、单选框和开关应能读出控件类型与选中状态。
- **滑块与进度条**　滑块应能读出当前值，进度条提供可访问名称和进度语义。

### 对比度

在实际背景上检查对比度，包括半透明浮层上的内容。

| 检查对象 | 最低对比度 |
| --- | --- |
| 普通文字 | 4.5:1 |
| 大号文字 | 3:1 |
| 必要的非文字元素（如图标、控件边界和焦点指示） | 3:1 |

判定依据见 WCAG 的[文字对比度](https://www.w3.org/WAI/WCAG22/Understanding/contrast-minimum.html)和[非文字对比度](https://www.w3.org/WAI/WCAG22/Understanding/non-text-contrast.html)。

### 验证范围

在目标桌面浏览器中覆盖亮暗主题、长内容滚动和系统偏好回退。每项记录为「通过」「未通过」或「未验证」。

当前进展见[原型验证状态](../prototype/README.md#验证状态)和[正式 Web 实现说明](../apps/web/README.md#界面实现)。

## 参考资料

| 用途 | 位置 |
| --- | --- |
| 页面布局与导航 | [工作台原型](../prototype/index.html) |
| 控件外观、状态与动效 | [组件展示页](../prototype/components.html) |
| 共用设计变量 | [tokens.css](../apps/web/src/app/tokens.css) |
| 组件展示页专用尺寸 | [theme.css](../prototype/theme.css) |
