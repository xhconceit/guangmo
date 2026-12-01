"use client";

import type { ComponentProps } from "react";
import { Button } from "@/components/ui/Button";
import { ArrowUpIcon } from "@/components/ui/Icon";

type SendButtonProps = Pick<ComponentProps<typeof Button>, "type" | "disabled">;

export function SendButton({ type, disabled }: SendButtonProps) {
  return (
    <Button
      type={type}
      disabled={disabled}
      aria-label="发送"
      shape="pill"
      size="sm"
      className="h-compact w-(--size-52)"
    >
      <ArrowUpIcon size={18} aria-hidden="true" />
    </Button>
  );
}
