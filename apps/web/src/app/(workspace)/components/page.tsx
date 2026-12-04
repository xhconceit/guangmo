import type { Metadata } from "next";
import { Button } from "@/components/ui/Button";
import { SendButton } from "@/features/conversation/components/send-button";
import { IconButtonExample } from "./icon-button-example";
import { Textarea } from "@/components/ui/Textarea";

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
  {
    label: "主要胶囊",
    button: <Button shape="pill" className="h-10">保存</Button>,
  },
  {
    label: "次级胶囊",
    button: (
      <Button variant="secondary" shape="pill" className="h-compact">
        预览
      </Button>
    ),
  },
  { label: "发送 · 36px", button: <SendButton /> },
];

export default function ComponentsPage() {
  return (
    <div lang="zh-CN" className="mx-auto max-w-content">
      <h1>
        组件库
      </h1>

      <section
        aria-labelledby="buttons-heading"
        className="grid gap-(--space-3) border-t border-line py-(--space-5) md:grid-cols-4"
      >
        <h2 id="buttons-heading">
          按钮
        </h2>

        <div className="grid min-w-0 gap-(--space-3) md:col-span-3">
          {buttonExamples.map(({ variant, label, action }) => (
            <div
              key={variant}
              className="flex flex-wrap items-center gap-(--space-3)"
            >
              <span className="text-secondary">{label}</span>
              <Button variant={variant}>{action}</Button>
              <Button variant={variant} disabled>
                {action}
              </Button>
            </div>
          ))}
          <div className="flex flex-wrap items-end gap-4">
            {sizeExamples.map(({ label, button }) => (
              <figure key={label} className="grid justify-items-center gap-2">
                {button}
                <figcaption className="text-secondary">{label}</figcaption>
              </figure>
            ))}
          </div>
        </div>
      </section>

      <section
        aria-labelledby="icon-buttons-heading"
        className="grid gap-(--space-3) border-t border-line py-(--space-5) md:grid-cols-4"
      >
        <h2 id="icon-buttons-heading">图标按钮</h2>
        <div className="grid min-w-0 gap-(--space-3) md:col-span-3">
          <IconButtonExample size="sm" />
          <IconButtonExample size="md" />
        </div>
      </section>


      <section aria-labelledby="textarea-heading" className="grid gap-3 border-t border-line py-5">
        <h2 id="textarea-heading">多行输入框</h2>
       <div className="grid items-start gap-x-4 gap-y-3 p-(--space-5) sm:grid-cols-2">
          <label className="grid gap-2">
            备注
            <Textarea rows={3} className="min-h-24" placeholder="输入备注" />
          </label>

          <label className="grid gap-2">
            消息
            <Textarea autoResize placeholder="输入消息" />
          </label>

          <label className="grid cursor-not-allowed gap-2 text-disabled">
            备注（禁用）
            <Textarea
              rows={3}
              className="min-h-24"
              defaultValue="已归档的备注"
              disabled
            />
          </label>

          <label className="grid cursor-not-allowed gap-2 text-disabled">
            消息（禁用）
            <Textarea autoResize defaultValue="当前会话已结束" disabled />
          </label>
        </div>
      </section>

    </div>
  );
}
