"use client";

import { useId, useState, type KeyboardEvent, type ReactNode } from "react";

type TabItem = {
  id: string;
  label: string;
  content: ReactNode;
  disabled?: boolean;
};

type TabsProps = {
  label: string;
  items: readonly TabItem[];
};

export function Tabs({ label, items }: TabsProps) {
  const groupId = useId();
  const firstEnabled = items.find((item) => !item.disabled);
  const [selectedId, setSelectedId] = useState(firstEnabled?.id);
  const selected = items.find((item) => item.id === selectedId) ?? firstEnabled ?? items[0];
  const tabStop = selected?.disabled ? firstEnabled : selected;

  function navigate(event: KeyboardEvent<HTMLButtonElement>) {
    const { key, currentTarget } = event;
    if (!["ArrowLeft", "ArrowRight", "Home", "End"].includes(key)) return;

    event.preventDefault();
    const buttons = Array.from(
      currentTarget.parentElement!.querySelectorAll<HTMLButtonElement>("button:enabled"),
    );
    const index = buttons.indexOf(currentTarget);
    let nextIndex = 0;
    switch (key) {
      case "ArrowLeft":
        nextIndex = (index - 1 + buttons.length) % buttons.length;
        break;
      case "ArrowRight":
        nextIndex = (index + 1) % buttons.length;
        break;
      case "End":
        nextIndex = buttons.length - 1;
        break;
    }
    buttons[nextIndex].focus();
  }

  if (!items.length) return null;

  return (
    <div className="grid min-w-0 gap-3">
      <div
        role="tablist"
        aria-label={label}
        className="inline-flex max-w-full flex-wrap gap-1 justify-self-start rounded-(--radius-sm) bg-(--tab-bg) p-1"
      >
        {items.map((item, index) => (
          <button
            key={item.id}
            type="button"
            id={groupId + "-tab-" + index}
            role="tab"
            aria-selected={item === selected}
            aria-controls={groupId + "-panel-" + index}
            tabIndex={item === tabStop ? 0 : -1}
            disabled={item.disabled}
            onFocus={() => setSelectedId(item.id)}
            onClick={() => setSelectedId(item.id)}
            onKeyDown={navigate}
            className={[
              "relative min-h-compact min-w-0 rounded-(--radius-md) px-3 py-1.5 wrap-anywhere",
              "text-secondary enabled:cursor-pointer enabled:hover:text-foreground disabled:text-disabled",
              "aria-selected:bg-surface aria-selected:shadow-(--frame-shadow) enabled:aria-selected:text-foreground",
              "aria-selected:after:absolute aria-selected:after:bottom-(--space-1) aria-selected:after:left-1/2",
              "aria-selected:after:w-[1em] aria-selected:after:-translate-x-1/2 aria-selected:after:border-b-(length:--border-width)",
              "focus-visible:control-focus transition-[color,background-color,box-shadow]",
              "duration-(--duration-200) ease-(--ease-popup) motion-reduce:transition-none",
            ].join(" ")}
          >
            {item.label}
          </button>
        ))}
      </div>
      {items.map((item, index) => (
        <div
          key={item.id}
          id={groupId + "-panel-" + index}
          role="tabpanel"
          aria-labelledby={groupId + "-tab-" + index}
          hidden={item !== selected}
          tabIndex={0}
          className="min-w-0 focus-visible:control-focus motion-safe:transition-opacity motion-safe:duration-(--duration-200) motion-safe:ease-(--ease-popup) motion-safe:starting:opacity-0"
        >
          {item.content}
        </div>
      ))}
    </div>
  );
}
