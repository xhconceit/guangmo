import type { ReactNode } from "react";

type AppShellProps = {
  sidebar: ReactNode;
  header?: ReactNode;
  children: ReactNode;
};

export function AppShell({ sidebar, header, children }: AppShellProps) {
  return (
    <div
      className="
        grid h-dvh overflow-hidden
        grid-cols-workspace
        gap-panel-gap
        bg-outer
        p-frame-gap
    "
    >
      <aside
        className="
          min-h-0 overflow-y-auto
          rounded-(--corner-radius-300) bg-surface
          px-1 py-2"
      >
        {sidebar}
      </aside>

      <div
        className="
        flex min-w-0 min-h-0  flex-col
        rounded-(--corner-radius-300) bg-surface
      "
      >
        {header != null && (
          <header
            className="
          flex min-h-header
          items-center justify-between
          px-page-inset
          "
          >
            {header}
          </header>
        )}
        <main
          className="
            m-0 w-full min-h-0 min-w-0 max-w-none flex-1
            overflow-y-auto
            px-page-inset
            py-6
          "
        >
          {children}
        </main>
      </div>
    </div>
  );
}
