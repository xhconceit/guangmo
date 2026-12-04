
import type { ComponentPropsWithoutRef } from "react"

type InputProps = ComponentPropsWithoutRef<"input">

export function Input({ type = "text", className, ...props }: InputProps) {
  return <input
    {...props}
    type={type}
    data-corner="round"
    className={[
      "block w-full min-w-0 min-h-compact"
    ].filter(Boolean).join(" ")}
  />
}
