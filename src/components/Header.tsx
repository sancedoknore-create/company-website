"use client";

import Link from "next/link";
import { useState } from "react";
import { navItems, site } from "@/data/site";

export function Header() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <header className="sticky inset-x-0 top-0 z-50 border-b border-white/10 bg-slate-950/75 backdrop-blur-2xl">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3 sm:px-6 lg:px-8">
        <Link href="#top" className="flex items-center gap-3" onClick={() => setIsOpen(false)}>
          <span className="grid h-10 w-10 place-items-center rounded-2xl bg-cyan-400/15 text-2xl text-cyan-300 shadow-lg shadow-cyan-400/10 ring-1 ring-cyan-300/30 [font-family:HYShangWeiShouShu,serif]">
            叁
          </span>
          <span className="text-sm font-semibold tracking-[0.18em] text-white sm:text-base">
            {site.name}
          </span>
        </Link>
        <nav className="hidden items-center gap-6 rounded-full border border-white/10 bg-white/[0.04] px-5 py-2 text-sm text-slate-300 lg:flex">
          {navItems.map((item) => (
            <Link key={item.href} href={item.href} className="transition hover:text-cyan-300">
              {item.label}
            </Link>
          ))}
        </nav>
        <div className="flex items-center gap-2">
          <Link
            href="#contact"
            className="hidden rounded-full border border-cyan-300/40 px-4 py-2 text-sm font-medium text-cyan-100 shadow-lg shadow-cyan-950/20 transition hover:border-cyan-200 hover:bg-cyan-300/10 sm:inline-flex"
            onClick={() => setIsOpen(false)}
          >
            获取方案
          </Link>
          <button
            type="button"
            className="rounded-full border border-white/15 px-3 py-2 text-sm text-white transition hover:border-cyan-300/60 hover:bg-white/10 lg:hidden"
            onClick={() => setIsOpen((open) => !open)}
          >
            {isOpen ? "关闭" : "菜单"}
          </button>
        </div>
      </div>
      {isOpen ? (
        <div className="border-t border-white/10 bg-slate-950/95 px-4 py-4 shadow-2xl shadow-cyan-950/30 lg:hidden">
          <nav className="mx-auto grid max-w-7xl gap-2 text-sm text-slate-200 sm:grid-cols-2">
            {navItems.map((item) => (
              <Link
                key={item.href}
                href={item.href}
                className="rounded-2xl border border-white/10 bg-white/[0.04] px-4 py-3 transition hover:border-cyan-300/40 hover:bg-cyan-300/10"
                onClick={() => setIsOpen(false)}
              >
                {item.label}
              </Link>
            ))}
          </nav>
        </div>
      ) : null}
    </header>
  );
}
