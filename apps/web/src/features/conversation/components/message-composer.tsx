"use client";

import { Textarea } from "@/components/ui/Textarea";
import { SendButton } from "./send-button";

type MessageComposerProps = {
  value: string;
  onValueChange: (value: string) => void;
  onSend: () => void;
}


export function MessageComposer({
  value,
  onValueChange,
  onSend
}: MessageComposerProps) {
  return (<form
    className="
      flex items-end gap-2 rounded-(--radius-xl)
      has-[>textarea:focus-visible]:control-focus
      [&>textarea:focus-visible]:outline-none
    "
    onSubmit={(event) => {
      event.preventDefault()
      if (!value.trim()) return;
      onSend()
    }}
  >
    <Textarea
      autoResize
      className="flex-1"
      aria-label="信息内容"
      placeholder="输入信息..."
      value={value}
      onChange={(event) => onValueChange(event.target.value)}
      onKeyDown={(event) => {
        // 中文输入法确认候选词时，不触发发送
        if (
          event.nativeEvent.isComposing ||
          event.nativeEvent.keyCode === 229
        ) return

        // 只处理单独按下 Enter; Shift + Enter 保留默认换行
        if (
          event.key !== "Enter" ||
          event.shiftKey ||
          event.ctrlKey ||
          event.altKey ||
          event.metaKey
        ) return;

        event.preventDefault()

        // 长按 Enter 时，不重复提交
        if (event.repeat) return;

        event.currentTarget.form?.requestSubmit()
      }}
    />
    <SendButton type="submit" disabled={!value.trim()} />
  </form>)
}
