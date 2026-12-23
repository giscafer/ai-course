"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X } from "@phosphor-icons/react";
import { useState } from "react";

const links = [
  { href: "/path", label: "课程路径" },
  { href: "/guide", label: "家长指南" },
  { href: "/customize", label: "定制工坊" },
  { href: "/materials", label: "材料" },
];

export function SiteHeader() {
  const pathname = usePathname();
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-20 border-b border-line bg-[color-mix(in_srgb,var(--ground)_88%,transparent)] backdrop-blur-md">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link href="/" className="flex items-center gap-2 no-underline">
          <span className="grid h-8 w-8 place-items-center rounded-full bg-accent text-sm font-bold text-accent-ink">
            课
          </span>
          <span className="text-base font-semibold tracking-tight">家庭科创课</span>
        </Link>

        <nav className="hidden items-center gap-1 md:flex">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                className={`rounded-full px-3 py-2 text-sm no-underline ${
                  active ? "bg-ground-2 font-semibold" : "text-ink-soft hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href="/lessons/home-lab" className="btn btn-primary ml-2 min-h-10 px-4 text-sm">
            开始上课
          </Link>
        </nav>

        <button
          type="button"
          className="grid h-10 w-10 place-items-center rounded-full border border-line md:hidden"
          aria-expanded={open}
          aria-label={open ? "关闭菜单" : "打开菜单"}
          onClick={() => setOpen((value) => !value)}
        >
          {open ? <X size={20} /> : <List size={20} />}
        </button>
      </div>

      {open ? (
        <nav className="wrap flex flex-col gap-1 pb-4 md:hidden">
          {links.map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className="rounded-xl px-3 py-3 no-underline hover:bg-ground-2"
              onClick={() => setOpen(false)}
            >
              {link.label}
            </Link>
          ))}
          <Link
            href="/lessons/home-lab"
            className="btn btn-primary mt-2"
            onClick={() => setOpen(false)}
          >
            开始上课
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
