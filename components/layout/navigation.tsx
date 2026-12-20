"use client";

import { useEffect, useRef, useState } from "react";

const items = [
  ["About", "about"], ["Selected work", "work"], ["Experience", "experience"],
  ["Expertise", "expertise"], ["Contact", "contact"],
];

export function Navigation() {
  const menu = useRef<HTMLDetailsElement>(null);
  const [active, setActive] = useState("");

  useEffect(() => {
    const syncHash = () => setActive(window.location.hash.slice(1));
    syncHash();
    window.addEventListener("hashchange", syncHash);
    return () => window.removeEventListener("hashchange", syncHash);
  }, []);

  useEffect(() => {
    const disclosure = menu.current;
    if (!disclosure) return;

    const close = () => { disclosure.open = false; };
    const dismissOutside = (event: Event) => {
      if (disclosure.open && !event.composedPath().includes(disclosure)) close();
    };
    const desktop = window.matchMedia("(min-width: 64rem)");
    desktop.addEventListener("change", close);
    document.addEventListener("pointerdown", dismissOutside);
    document.addEventListener("focusin", dismissOutside);
    return () => {
      desktop.removeEventListener("change", close);
      document.removeEventListener("pointerdown", dismissOutside);
      document.removeEventListener("focusin", dismissOutside);
    };
  }, []);

  return (
    <nav aria-label="Main" className="text-sm font-semibold text-muted">
      <div className="hidden gap-7 lg:flex">
        {items.map(([label, id]) => (
          <a key={id} href={`#${id}`} aria-current={active === id ? "location" : undefined}
            className="py-3 hover:text-accent aria-[current=location]:text-accent aria-[current=location]:underline underline-offset-4">{label}</a>
        ))}
      </div>
      <details className="group lg:hidden" ref={menu} onKeyDown={(event) => {
        if (event.key === "Escape") {
          event.currentTarget.open = false;
          event.currentTarget.querySelector("summary")?.focus();
        }
      }}>
        <summary className="flex min-h-11 list-none items-center gap-2 rounded-md border border-line px-4 text-ink group-open:bg-ink group-open:text-canvas focus-visible:outline-accent [&::-webkit-details-marker]:hidden">
          <span className="group-open:hidden">Menu</span>
          <span className="hidden group-open:inline">Close</span>
          <svg aria-hidden="true" width="20" height="20" viewBox="0 0 20 20" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round">
            <path className="group-open:hidden" d="M2 5h16M2 10h16M2 15h16" />
            <path className="hidden group-open:block" d="M4 4l12 12M16 4L4 16" />
          </svg>
        </summary>
        <div className="absolute inset-x-0 top-full z-10 max-h-[calc(100dvh-100%)] divide-y divide-line overflow-y-auto overscroll-contain border-y border-line bg-canvas px-gutter py-2 shadow-lg shadow-forest/10">
          {items.map(([label, id]) => (
            <a key={id} href={`#${id}`}
              aria-current={active === id ? "location" : undefined}
              onClick={() => { if (menu.current) menu.current.open = false; }}
              className="flex min-h-14 items-center justify-between px-1 text-lg font-medium text-ink hover:text-accent aria-[current=location]:text-accent aria-[current=location]:underline underline-offset-4 focus-visible:-outline-offset-2 active:bg-subtle">
              {label}
              <span aria-hidden="true" className="text-accent">↓</span>
            </a>
          ))}
        </div>
      </details>
    </nav>
  );
}
