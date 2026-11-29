import { ComponentPropsWithoutRef, ReactNode } from "react";

type IconButtonProps = Omit<
  ComponentPropsWithoutRef<"button">,
  "children" | "aria-label"
> & {
  label: string;
  size?: "sm" | "md";
  children: ReactNode;
};

const sizeClasses = {
  sm: "[&_svg]:size-[18px]",
  md: "[&_svg]:size-5",
};

export function IconButton({
  label,
  children,
  type = "button",
  size = "md",
  className,
  ...props
}: IconButtonProps) {
  return (
    <button
      {...props}
      type={type}
      aria-label={label}
      className={[
        "inline-flex shrink-0 items-center justify-center",
        "[&_svg]:shrink-0",
        "m-0 border-0 p-0 rounded-control",
        "bg-transparent text-secondary",
        "size-compact pointer-coarse:size-touch control-transition",
        "enabled:cursor-pointer enabled:hover:bg-hover",
        "enabled:hover:text-foreground enabled:active:bg-pressed enabled:active:text-foreground",
        "disabled:cursor-not-allowed disabled:text-disabled",
        "focus-visible:control-focus",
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
