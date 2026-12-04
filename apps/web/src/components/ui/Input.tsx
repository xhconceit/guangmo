import type { ComponentPropsWithoutRef } from "react";

type InputProps = ComponentPropsWithoutRef<"input">;

export function Input({ type = "text", className, ...props }: InputProps) {
  return (
    <input
      {...props}
      type={type}
      data-corner="round"
      className={[
        "block w-full min-w-0 min-h-compact rounded-full border-0 px-3",
        "bg-input-bg text-foreground placeholder:text-secondary control-transition",
        "focus-visible:control-focus",
        "disabled:cursor-not-allowed disabled:bg-disabled-input disabled:text-disabled disabled:placeholder:text-disabled",
        className,
      ].filter(Boolean).join(" ")}
    />
  );
}
