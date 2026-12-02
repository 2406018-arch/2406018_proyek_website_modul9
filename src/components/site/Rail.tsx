"use client";

import { useEffect, useState } from "react";
import { cn } from "@/lib/utils";

const sections = [
  { id: "beranda", label: "Beranda" },
  { id: "proyek", label: "Proyek" },
  { id: "tentang", label: "Tentang" },
  { id: "kontak", label: "Kontak" },
];

export function Rail() {
  const [active, setActive] = useState("beranda");

  useEffect(() => {
    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) setActive(e.target.id);
        });
      },
      { rootMargin: "-45% 0px -50% 0px" }
    );
    sections.forEach((s) => {
      const el = document.getElementById(s.id);
      if (el) observer.observe(el);
    });
    return () => observer.disconnect();
  }, []);

  return (
    <>
      {/* Rail vertikal (desktop) */}
      <aside className="fixed inset-y-0 left-0 z-40 hidden w-[88px] flex-col items-center justify-between border-r border-emerald-900/10 bg-white/80 py-8 backdrop-blur lg:flex">
        <a
          href="#beranda"
          aria-label="Ke beranda"
          className="grid size-11 place-items-center rounded-full bg-emerald-600 text-sm font-black text-white"
        >
          H
        </a>

        <nav className="flex flex-col items-center gap-7">
          {sections.map((s, i) => (
            <a
              key={s.id}
              href={`#${s.id}`}
              className="group flex flex-col items-center gap-2"
            >
              <span
                className={cn(
                  "font-mono text-[10px] tabular-nums transition-colors",
                  active === s.id ? "text-blue-600" : "text-slate-400"
                )}
              >
                0{i + 1}
              </span>
              <span
                className={cn(
                  "block w-px transition-all duration-300",
                  active === s.id
                    ? "h-8 bg-blue-600"
                    : "h-3 bg-slate-300 group-hover:h-6 group-hover:bg-emerald-500"
                )}
              />
              <span
                className={cn(
                  "text-[11px] font-semibold uppercase tracking-[0.2em] [writing-mode:vertical-rl]",
                  active === s.id ? "text-slate-900" : "text-slate-400"
                )}
              >
                {s.label}
              </span>
            </a>
          ))}
        </nav>

        <span className="font-mono text-[10px] text-slate-400 [writing-mode:vertical-rl]">
          © 2026
        </span>
      </aside>

      {/* Bar atas (mobile) */}
      <header className="fixed inset-x-0 top-0 z-40 flex items-center justify-between border-b border-emerald-900/10 bg-white/85 px-5 py-3 backdrop-blur lg:hidden">
        <a href="#beranda" className="font-black tracking-tight text-emerald-700">
          Hilma<span className="text-blue-600">.</span>
        </a>
        <nav className="flex gap-4 text-xs font-semibold uppercase tracking-widest text-slate-500">
          {sections.slice(1).map((s) => (
            <a key={s.id} href={`#${s.id}`} className="hover:text-emerald-700">
              {s.label}
            </a>
          ))}
        </nav>
      </header>
    </>
  );
}
