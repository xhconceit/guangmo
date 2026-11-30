import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";

export const metadata: Metadata = {
  title: "组件库 · 广莫",
};

const buttonExamples = [
  {
    variant: "primary",
    label: "主要",
    action: "保存",
  },

  {
    variant: "secondary",
    label: "次级",
    action: "预览",
  },
  { variant: "ghost", label: "文本", action: "取消" },
] as const;

const sizeExamples = [
  { label: "主要胶囊", action: "保存", variant: "primary", shape: "pill", height: "h-10" },
  { label: "次级胶囊", action: "预览", variant: "secondary", shape: "pill", height: "h-compact" },
  { label: "发送 · 36px", action: "发送", variant: "primary", shape: "rounded", height: "h-compact" },
] as const;

export default function ComponentsPage() {
  return (
    <div lang="zh-CN" className="mx-auto max-w-content">
      <h1 className="m-0 text-page-heading">
        组件库
      </h1>

      <section
        aria-labelledby="buttons-heading"
        className="grid gap-example-gap border-t border-line py-group-inset md:grid-cols-4"
      >
        <h2 id="buttons-heading" className="text-gallery-category">
          按钮
        </h2>

        <div className="grid min-w-0 gap-example-gap md:col-span-3">
          {buttonExamples.map(({ variant, label, action }) => (
            <div
              key={variant}
              className="flex flex-wrap items-center gap-example-gap"
            >
              <span className="text-secondary">{label}</span>
              <Button variant={variant}>{action}</Button>
              <Button variant={variant} disabled>
                {action}
              </Button>
            </div>
          ))}
          <div className="flex flex-wrap items-end gap-4">
            {sizeExamples.map(({ label, action, variant, shape, height }) => (
              <figure key={label} className="grid justify-items-center gap-2">
                <Button variant={variant} shape={shape} className={height}>
                  {action}
                </Button>
                <figcaption className="text-xs text-secondary">{label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>
    </div>
  );
}
