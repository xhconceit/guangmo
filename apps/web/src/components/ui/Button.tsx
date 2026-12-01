import { ComponentPropsWithoutRef } from "react";

type ButtonProps = ComponentPropsWithoutRef<"button"> & {
  variant?: "primary" | "ghost" | "secondary";
  size?: "sm" | "md";
  shape?: "rounded" | "pill";
};

const variantClasses = {
  primary:
    "bg-strong text-on-strong enabled:hover:opacity-85 enabled:active:bg-pressed-strong enabled:active:opacity-100 disabled:bg-disabled-bg",
  ghost:
    "bg-transparent text-foreground enabled:hover:bg-hover enabled:active:bg-pressed",
  secondary:
    "bg-secondary-bg disabled:bg-disabled-bg text-secondary enabled:hover:bg-hover enabled:active:bg-pressed enabled:active:text-foreground",
};

const sizeClasses = {
  sm: "py-1",
  md: "py-1.5",
};

export function Button({
  variant = "primary",
  size = "md",
  shape = "rounded",
  type = "button",
  className,
  children,
  ...props
}: ButtonProps) {
  return (
    <button
      {...props}
      type={type}
      data-corner={shape === "pill" ? "round" : undefined}
      className={[
        "inline-flex shrink-0 items-center justify-center gap-2 whitespace-nowrap",
        "m-0 border border-transparent",
        shape === "pill" ? "rounded-(--radius-round)" : "rounded-(--radius-md)",
        "px-(--space-3) min-h-compact",
        "control-transition",
        "enabled:cursor-pointer",
        "disabled:cursor-not-allowed disabled:border-[color:var(--disabled-border)] disabled:text-disabled",
        "focus-visible:control-focus",
        variantClasses[variant],
        sizeClasses[size],
        className,
      ]
        .filter(Boolean)
        .join(" ")}
    >
      {children}
    </button>
  );
}
