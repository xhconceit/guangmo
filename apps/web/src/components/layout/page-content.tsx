import type { ReactNode } from "react";

export function PageContent({ children }: { children?: ReactNode }) {
  return <div className="mx-auto w-full max-w-content">{children}</div>;
}
