"use client";

import { useState } from "react";
import { MinusIcon, PlusIcon } from "@/components/ui/Icon";
import { IconButton } from "@/components/ui/IconButton";

export function IconButtonExample({ size }: { size: "sm" | "md" }) {
  const [count, setCount] = useState(0);
  const labelId = `icon-button-size-${size}`;

  return (
    <div
      role="group"
      aria-labelledby={labelId}
      className="flex flex-wrap items-center gap-(--space-3)"
    >
      <span id={labelId} className="text-secondary">
        {size === "sm" ? "小图标 · 18px" : "标准图标 · 20px"}
      </span>
      <IconButton
        size={size}
        label="添加条目"
        title="添加条目"
        onClick={() => setCount((n) => n + 1)}
      >
        <PlusIcon aria-hidden="true" />
      </IconButton>
      <IconButton
        size={size}
        label="移除条目"
        title="移除条目"
        disabled={count === 0}
        onClick={() => setCount((n) => Math.max(0, n - 1))}
      >
        <MinusIcon aria-hidden="true" />
      </IconButton>
      <output>{count} 个条目</output>
    </div>
  );
}
