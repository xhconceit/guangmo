"use client";
import Link from "next/link";
import { usePathname } from "next/navigation";
import {
  ChatCircleIcon,
  CirclesFourIcon,
  CompassIcon,
  CheckCircleIcon,
  BrainIcon,
  LinkIcon,
  MoonIcon,
  SunIcon
} from "@/components/ui/Icon";
import { IconButton } from "../ui/IconButton";
import { toggleTheme } from "./theme-preference";

const navigation = [
  { href: "/", label: "对话", icon: ChatCircleIcon },
  { href: "/projects", label: "项目", icon: CirclesFourIcon },
  { href: "/directions", label: "发展方向", icon: CompassIcon },
  { href: "/review", label: "每周回看", icon: CheckCircleIcon },
  { href: "/memory", label: "记忆", icon: BrainIcon },
];

export function AppSidebar() {
  const pathname = usePathname();

  return (
    <div className="flex min-h-full flex-col">
      <nav className="flex shrink-0 flex-col" aria-label="主导航">
        {navigation.map((item) => {
          const Icon = item.icon;
          const active =
            item.href === "/"
              ? pathname === "/"
              : pathname === item.href || pathname.startsWith(`${item.href}/`);

          return (
            <Link
              key={item.href}
              href={item.href}
              className="
            group flex size-11 shrink-0 items-center justify-center
            rounded-(--radius-md) text-secondary
            focus-visible:outline-2 focus-visible:outline-offset-[-2px]
            focus-visible:outline-focus
            "
              aria-label={item.label}
              aria-current={active ? "page" : undefined}
              title={item.label}
            >
              <span
                className={[
                  "flex size-9 items-center justify-center",
                  "rounded-(--radius-md) control-transition ease-in-out",
                  active
                    ? "bg-selected text-foreground"
                    : "group-hover:bg-hover group-hover:text-foreground",
                ].join(" ")}
              >
                <Icon
                  size={20}
                  weight={active ? "fill" : "regular"}
                  aria-hidden="true"
                ></Icon>
              </span>
            </Link>
          );
        })}
      </nav>
      <div className="mt-auto flex shrink-0 flex-col items-center gap-1 pt-3">
        <IconButton
          size="md"
          className="min-h-11 min-w-11"
          label="切换亮暗模式"
          title="切换亮暗模式"
          onClick={async (event) => {
            const root = document.documentElement;
            if (!document.startViewTransition || window.matchMedia("(prefers-reduced-motion: reduce)").matches) {
              toggleTheme();
              return;
            }

            const themeStyle = getComputedStyle(root);
            const cssTime = themeStyle.getPropertyValue("--duration-400").trim().toLowerCase();
            const duration = parseFloat(cssTime) * (cssTime.endsWith("ms") ? 1 : 1000);
            if (!(duration > 0)) {
              toggleTheme();
              return;
            }
            const easing = themeStyle.getPropertyValue("--ease-theme").trim();
            const rect = event.currentTarget.getBoundingClientRect();
            const x = rect.left + rect.width / 2;
            const y = rect.top + rect.height / 2;
            const radius = Math.hypot(
              Math.max(x, window.innerWidth - x),
              Math.max(y, window.innerHeight - y)
            );
            const transition = document.startViewTransition(toggleTheme);
            try {
              await transition.ready;
            } catch {
              // 浏览器跳过扩散时仍会执行主题切换回调。
              return;
            }

            root.animate({
              clipPath: [
                `circle(0px at ${x}px ${y}px)`,
                `circle(${radius}px at ${x}px ${y}px)`,
              ],
            }, { duration, easing, pseudoElement: "::view-transition-new(root)" });
          }}
        >
          <MoonIcon aria-hidden="true" className="dark:hidden" />
          <SunIcon aria-hidden="true" className="hidden dark:block" />
        </IconButton>

        <IconButton size="md" label="已连接的生活" title="已连接的生活">
          <LinkIcon aria-hidden="true" />
        </IconButton>

        <IconButton size="md" label="账户" title="账户">
          <span
            aria-hidden="true"
            data-corner="round"
            className="
          flex size-7 items-center justify-center
          rounded-(--radius-round) bg-avatar text-secondary text-[11px]
          "
          >
            我
          </span>
        </IconButton>
      </div>
    </div>
  );
}
