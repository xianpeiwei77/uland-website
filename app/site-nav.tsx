"use client";

import { useEffect, useState } from "react";

const links = [
  { href: "#", label: "Home" },
  { href: "#about", label: "About" },
  { href: "#portfolio", label: "Portfolio" },
  { href: "#contact", label: "Contact" },
] as const;

function NavItem({
  href,
  label,
  scrolled,
}: {
  href: string;
  label: string;
  scrolled: boolean;
}) {
  return (
    <a
      href={href}
      className={`group relative py-1 text-[11px] tracking-[0.14em] uppercase transition-colors duration-500 sm:text-[12px] ${
        scrolled
          ? "text-stone-600 hover:text-stone-900"
          : "text-stone-200/95 hover:text-white"
      }`}
    >
      {label}
      <span
        className={`absolute -bottom-0.5 left-0 h-px w-0 transition-all duration-500 ease-out group-hover:w-full ${
          scrolled ? "bg-stone-900" : "bg-white/90"
        }`}
        aria-hidden
      />
    </a>
  );
}

export function SiteNav() {
  const [scrolled, setScrolled] = useState(false);

  useEffect(() => {
    const onScroll = () => {
      setScrolled(window.scrollY > 32);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    return () => window.removeEventListener("scroll", onScroll);
  }, []);

  return (
    <header
      className={`fixed top-0 right-0 left-0 z-50 transition-all duration-500 ease-out ${
        scrolled
          ? "border-b border-stone-400/25 bg-[#ebe6de]/65 shadow-[0_8px_32px_rgba(28,28,26,0.06)] backdrop-blur-xl backdrop-saturate-150"
          : "border-b border-transparent bg-transparent"
      }`}
    >
      <nav className="relative mx-auto flex h-14 max-w-7xl items-center justify-between px-6 sm:h-[60px] sm:px-10 lg:px-14">
        <a
          href="#"
          className={`group z-10 transition-opacity duration-300 hover:opacity-75 ${
            scrolled ? "text-stone-900" : "text-[#f7f4ef]"
          }`}
        >
          <span className="block text-[11px] font-medium tracking-[0.28em] uppercase">
            Uland
          </span>
          <span
            className={`mt-0.5 hidden text-[10px] tracking-[0.18em] uppercase sm:block ${
              scrolled ? "text-stone-500" : "text-stone-300/80"
            }`}
          >
            Floral Studio
          </span>
        </a>

        <ul className="absolute top-1/2 left-1/2 hidden -translate-x-1/2 -translate-y-1/2 items-center gap-10 md:flex lg:gap-14">
          {links.map((link) => (
            <li key={link.href}>
              <NavItem
                href={link.href}
                label={link.label}
                scrolled={scrolled}
              />
            </li>
          ))}
        </ul>

        <div className="hidden w-[72px] md:block" aria-hidden />
      </nav>

      <div
        className={`flex justify-center gap-6 border-t px-4 py-2.5 md:hidden ${
          scrolled
            ? "border-stone-400/20 bg-[#ebe6de]/40 backdrop-blur-md"
            : "border-white/10 bg-black/10 backdrop-blur-sm"
        }`}
      >
        {links.map((link) => (
          <NavItem
            key={link.href}
            href={link.href}
            label={link.label}
            scrolled={scrolled}
          />
        ))}
      </div>
    </header>
  );
}
