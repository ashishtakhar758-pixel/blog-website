"use client";

import Link from "next/link";
import { Menu, X } from "lucide-react";
import { useState } from "react";

const links = [
  { label: "Articles", href: "/blog" },
  { label: "AI Tools", href: "/tools" },
  { label: "Models", href: "/models" },
  { label: "Categories", href: "/categories" },
  { label: "About", href: "/about" },
  { label: "Search", href: "/search" },
];

export function MobileMenu() {
  const [isOpen, setIsOpen] = useState(false);

  return (
    <div className="md:hidden">
      <button
        type="button"
        className="rounded-full border border-white/15 p-2 text-slate-200 transition hover:border-cyan-300/60 hover:text-cyan-200"
        aria-label={isOpen ? "Close menu" : "Open menu"}
        aria-expanded={isOpen}
        onClick={() => setIsOpen((open) => !open)}
      >
        {isOpen ? <X size={18} /> : <Menu size={18} />}
      </button>
      {isOpen && (
        <div className="mobile-menu-panel absolute inset-x-0 top-20 border-b border-white/10 bg-[#080a0f]/95 px-6 py-5 backdrop-blur-xl">
          <div className="mx-auto flex max-w-7xl flex-col gap-4">
            {links.map((link) => (
              <Link key={link.href} href={link.href} className="text-sm uppercase tracking-[0.18em] text-slate-300 hover:text-white" onClick={() => setIsOpen(false)}>
                {link.label}
              </Link>
            ))}
          </div>
        </div>
      )}
    </div>
  );
}
