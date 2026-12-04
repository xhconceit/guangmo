"use client";
import { useLayoutEffect, useRef, type ComponentPropsWithoutRef } from "react";

type TextareaProps = ComponentPropsWithoutRef<"textarea"> & {
  autoResize?: boolean
}

export function Textarea({
  className,
  rows = 1,
  value,
  autoResize = false,
  ...props
}: TextareaProps) {
  const textareaRef = useRef<HTMLTextAreaElement>(null)

  useLayoutEffect(() => {
    const element = textareaRef.current
    if (!element || !autoResize) return

    function resize() {
      if (!element) return

      // 先重置，删除内容时才能缩回去。
      element.style.height = "auto";

      const style = window.getComputedStyle(element);
      const borderHeight =
        parseFloat(style.borderTopWidth) + parseFloat(style.borderBottomWidth);
      element.style.height = `${element.scrollHeight + borderHeight}px`;
    }


    resize();
    window.addEventListener("resize", resize);

    if (value === undefined) {
      element.addEventListener("input", resize)
    }

    return () => {
      window.removeEventListener("resize", resize);
      element.removeEventListener("input", resize);
      element.style.height = "";
    };
  }, [value, autoResize])

  return (
    <textarea
      {...props}
      ref={textareaRef}
      value={value}
      rows={rows}
      className={[
        "m-0 block w-full min-w-0 min-h-13",
        "rounded-lg border-0 px-3 py-2",
        "bg-input-bg text-foreground control-transition",
        "placeholder:text-secondary",
        "[scrollbar-color:var(--scrollbar-thumb)_var(--scrollbar-track)]",
        autoResize
          ? "max-h-40 resize-none overflow-y-auto"
          : "resize-y",
        "focus-visible:control-focus",
        "disabled:cursor-not-allowed disabled:resize-none disabled:bg-disabled-input disabled:text-disabled disabled:placeholder:text-disabled",
        className
      ].filter(Boolean).join(" ")}
    >
    </textarea>
  )
}
