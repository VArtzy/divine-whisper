"use client";

import Link from "next/link";
import { usePathname } from "next/navigation";
import { useState } from "react";

import { navLinks } from "@/lib/site-data";

export function SiteHeader() {
  const pathname = usePathname();
  const [isOpen, setIsOpen] = useState(false);

  const isActive = (href: string) => {
    if (href === "/") {
      return pathname === href;
    }

    return pathname === href || pathname.startsWith(`${href}/`);
  };

  return (
    <header className="sticky top-0 z-50 border-b border-[rgba(122,110,142,0.12)] bg-[rgba(245,243,240,0.88)] backdrop-blur-xl">
      <div className="container-shell">
        <div className="flex h-20 items-center justify-between gap-6">
          <Link
            href="/"
            className="text-3xl leading-none text-[var(--color-charcoal)]"
            onClick={() => setIsOpen(false)}
          >
            Divine Whisper
          </Link>

          <nav aria-label="Primary" className="hidden items-center gap-2 md:flex">
            {navLinks.map((link) => {
              const active = isActive(link.href);

              return (
                <Link
                  key={link.href}
                  href={link.href}
                  aria-current={active ? "page" : undefined}
                  className={`rounded-full px-4 py-2 text-sm font-medium transition-colors ${
                    active
                      ? "bg-[rgba(197,191,232,0.34)] text-[var(--color-deep-plum)]"
                      : "text-[rgba(46,46,46,0.72)] hover:text-[var(--color-deep-plum)]"
                  }`}
                  onClick={() => setIsOpen(false)}
                >
                  {link.label}
                </Link>
              );
            })}
          </nav>

          <button
            type="button"
            className="inline-flex items-center rounded-full border border-[rgba(122,110,142,0.12)] px-4 py-2 text-sm font-medium text-[var(--color-charcoal)] md:hidden"
            onClick={() => setIsOpen((open) => !open)}
            aria-expanded={isOpen}
            aria-controls="mobile-navigation"
            aria-label="Toggle navigation menu"
          >
            {isOpen ? "Close" : "Menu"}
          </button>
        </div>

        {isOpen ? (
          <nav
            id="mobile-navigation"
            aria-label="Mobile"
            className="pb-6 md:hidden"
          >
            <div className="card-surface flex flex-col gap-2 p-3">
              {navLinks.map((link) => {
                const active = isActive(link.href);

                return (
                  <Link
                    key={link.href}
                    href={link.href}
                    aria-current={active ? "page" : undefined}
                    className={`rounded-2xl px-4 py-3 text-sm font-medium transition-colors ${
                      active
                        ? "bg-[rgba(197,191,232,0.34)] text-[var(--color-deep-plum)]"
                        : "text-[rgba(46,46,46,0.72)] hover:bg-white/60 hover:text-[var(--color-deep-plum)]"
                    }`}
                    onClick={() => setIsOpen(false)}
                  >
                    {link.label}
                  </Link>
                );
              })}
            </div>
          </nav>
        ) : null}
      </div>
    </header>
  );
}
