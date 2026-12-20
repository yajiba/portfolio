import type { ReactNode } from "react";

export function Container({ children }: { children: ReactNode }) {
  return (
    <div className="px-gutter">
      <div className="mx-auto max-w-page">{children}</div>
    </div>
  );
}
