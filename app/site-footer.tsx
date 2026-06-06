const socialLinks = [
  {
    label: "Instagram",
    href: "https://instagram.com/uland.studio",
    external: true,
  },
  {
    label: "WeChat",
    href: "#contact",
    external: false,
  },
  {
    label: "Email",
    href: "mailto:hello@uland.studio",
    external: false,
  },
] as const;

export function SiteFooter() {
  const year = new Date().getFullYear();

  return (
    <footer className="border-t border-stone-400/25 bg-[#e8e4dc]">
      <div className="mx-auto max-w-7xl px-6 py-16 sm:px-10 sm:py-20 lg:px-14 lg:py-24">
        <div className="flex flex-col items-center text-center">
          <a
            href="#"
            className="group transition-opacity duration-300 hover:opacity-70"
          >
            <span className="block text-[11px] font-medium tracking-[0.35em] text-stone-500 uppercase">
              Uland
            </span>
            <span className="mt-3 block text-2xl font-light tracking-[-0.02em] text-stone-900 sm:text-3xl">
              Uland Floral Studio
            </span>
          </a>

          <p className="mt-5 max-w-md text-[14px] leading-relaxed font-light text-stone-500">
            Botanical compositions for weddings, events, and everyday rituals.
          </p>

          <nav
            aria-label="Social and contact"
            className="mt-12 flex flex-wrap items-center justify-center gap-x-10 gap-y-4 sm:gap-x-14"
          >
            {socialLinks.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="group relative py-1 text-[12px] tracking-[0.14em] text-stone-600 uppercase transition-colors duration-300 hover:text-stone-900"
                {...(link.external
                  ? { target: "_blank", rel: "noopener noreferrer" }
                  : {})}
              >
                {link.label}
                <span
                  className="absolute -bottom-0.5 left-0 h-px w-0 bg-stone-900 transition-all duration-500 ease-out group-hover:w-full"
                  aria-hidden
                />
              </a>
            ))}
          </nav>
        </div>

        <div className="mt-16 flex flex-col items-center gap-4 border-t border-stone-400/20 pt-8 sm:mt-20 sm:flex-row sm:justify-between sm:pt-10">
          <p className="text-[10px] tracking-[0.18em] text-stone-500 uppercase">
            © {year} Uland Floral Studio. All rights reserved.
          </p>
          <p className="text-[10px] tracking-[0.12em] text-stone-400">
            Crafted with intention · Shanghai
          </p>
        </div>
      </div>
    </footer>
  );
}
