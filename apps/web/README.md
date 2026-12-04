This is a [Next.js](https://nextjs.org) project bootstrapped with [`create-next-app`](https://nextjs.org/docs/app/api-reference/cli/create-next-app).

## 界面实现

[基础组件](src/components/ui)管理外观与状态，业务页面负责组合与触发条件。共享 token 的定义与选用见[设计变量分层](../../design/design-system.md#设计变量分层)。正式 Web 在 [globals.css](src/app/globals.css) 的 `@theme inline` 中按用途映射 Tailwind 工具类，间距映射需核对实际取值。

图标统一从 [Icon.tsx](src/components/ui/Icon.tsx) 导入并校准，只缩放图形，保持点击范围。连续圆角在 `@supports` 内应用于元素和伪元素，圆形和胶囊用 `data-corner="round"` 标记。输入高度和主题扩散范围可按内容与位置计算。

在 `/components` 可以切换标签页，比较单行和多行输入框的启用、禁用状态。在对话首页输入草稿后，可以用 Tab 在输入区与发送按钮之间移动。[组件选用规则](../../design/design-system.md#组件)

目前待接入的共用设计包括以下几项。

- 内容占位页限宽。
- 复选框、开关和通用列表，按钮以外控件的紧凑尺寸、状态色和动效，以及按下、加载、错误和成功反馈。
- 面板及浮层阴影、间距工具类与浮层显隐，以及聊天控件其余圆角和边框的接入。

对话页进展见[正式 Web 实现缺口](../../docs/对话页面规范.md#正式-web-实现缺口)。

## Getting Started

First, run the development server:

```bash
npm run dev
# or
yarn dev
# or
pnpm dev
# or
bun dev
```

Open [http://localhost:3000](http://localhost:3000) with your browser to see the result.

You can start editing the page by modifying `app/page.tsx`. The page auto-updates as you edit the file.

This project uses [`next/font`](https://nextjs.org/docs/app/building-your-application/optimizing/fonts) to automatically optimize and load [Geist](https://vercel.com/font), a new font family for Vercel.

## Learn More

To learn more about Next.js, take a look at the following resources:

- [Next.js Documentation](https://nextjs.org/docs) - learn about Next.js features and API.
- [Learn Next.js](https://nextjs.org/learn) - an interactive Next.js tutorial.

You can check out [the Next.js GitHub repository](https://github.com/vercel/next.js) - your feedback and contributions are welcome!

## Deploy on Vercel

The easiest way to deploy your Next.js app is to use the [Vercel Platform](https://vercel.com/new?utm_medium=default-template&filter=next.js&utm_source=create-next-app&utm_campaign=create-next-app-readme) from the creators of Next.js.

Check out our [Next.js deployment documentation](https://nextjs.org/docs/app/building-your-application/deploying) for more details.
