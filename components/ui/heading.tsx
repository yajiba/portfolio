import type { ReactNode } from "react";

export function Heading({ label, children, accent, dark = false }: {
  label: string;
  children: ReactNode;
  accent: string;
  dark?: boolean;
}) {
  const color = dark ? "text-forest-accent" : "text-accent";
  return (
    <div>
      <p className={`mb-5 text-sm font-bold tracking-[0.16em] uppercase ${dark ? "text-forest-muted" : "text-accent"}`}>{label}</p>
      <h2>{children} <em className={`font-editorial font-normal ${color}`}>{accent}</em></h2>
    </div>
  );
}
