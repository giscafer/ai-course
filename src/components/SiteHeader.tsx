"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { List, X } from "@phosphor-icons/react";
import { useEffect, useState } from "react";
import { Brand } from "@/components/Logo";
import { ThemeToggle } from "@/components/ThemeToggle";

const links = [
  { href: "/path", label: "课程路径" },
  { href: "/guide", label: "家长指南" },
  { href: "/resources", label: "资源" },
  { href: "/customize", label: "定制工坊" },
  { href: "/materials", label: "材料" },
];

const startHref = "/lessons/home-lab";

export function SiteHeader() {
  const pathname = usePathname();
  const [openPath, setOpenPath] = useState<string | null>(null);
  const open = openPath === pathname;

  useEffect(() => {
    if (!open) return;

    function onKeyDown(event: KeyboardEvent) {
      if (event.key === "Escape") setOpenPath(null);
    }

    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [open]);

  return (
    <header className="site-header sticky top-0 z-30">
      <div className="wrap flex h-16 items-center justify-between gap-4">
        <Link
          href="/"
          className="rounded-xl no-underline"
          aria-label="家庭科创课 首页"
          onClick={() => setOpenPath(null)}
        >
          <Brand />
        </Link>

        <nav className="hidden items-center gap-1 md:flex" aria-label="主导航">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-full px-3 py-2 text-sm no-underline transition-colors ${
                  active ? "bg-ground-2 font-semibold" : "text-ink-soft hover:bg-ground-2/60 hover:text-ink"
                }`}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href={startHref} className="btn btn-primary ml-2 min-h-10 px-4 text-sm">
            开始上课
          </Link>
        </nav>

        <div className="flex items-center gap-2">
          <ThemeToggle />
          <button
            type="button"
            className="grid h-11 w-11 place-items-center rounded-lg text-ink-soft transition-colors hover:bg-ground-2 hover:text-ink md:hidden"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? "关闭菜单" : "打开菜单"}
            onClick={() => setOpenPath(open ? null : pathname)}
          >
            {open ? <X size={20} /> : <List size={20} />}
          </button>
        </div>
      </div>

      {open ? (
        <nav id="mobile-nav" className="wrap flex flex-col gap-1 pb-4 md:hidden" aria-label="移动端导航">
          {links.map((link) => {
            const active = pathname === link.href || pathname.startsWith(`${link.href}/`);
            return (
              <Link
                key={link.href}
                href={link.href}
                aria-current={active ? "page" : undefined}
                className={`rounded-xl px-3 py-3 no-underline ${
                  active ? "bg-ground-2 font-semibold" : "hover:bg-ground-2"
                }`}
                onClick={() => setOpenPath(null)}
              >
                {link.label}
              </Link>
            );
          })}
          <Link href={startHref} className="btn btn-primary mt-2" onClick={() => setOpenPath(null)}>
            开始上课
          </Link>
        </nav>
      ) : null}
    </header>
  );
}
