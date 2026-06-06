import { PortfolioGallery } from "./portfolio-gallery";
import { SiteFooter } from "./site-footer";
import { SiteNav } from "./site-nav";

const cream = "#ebe6de";
const ink = "#1c1c1a";

export default function Home() {
  return (
    <>
      <style>{`
        @keyframes uland-fade-up {
          from { opacity: 0; transform: translateY(28px); }
          to { opacity: 1; transform: translateY(0); }
        }
        @keyframes uland-fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes uland-scroll-hint {
          0%, 100% { opacity: 0.35; transform: translateY(0); }
          50% { opacity: 1; transform: translateY(6px); }
        }
        .uland-hero-line { animation: uland-fade-up 1.1s cubic-bezier(0.22, 1, 0.36, 1) forwards; }
        .uland-hero-line-2 { animation: uland-fade-up 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.15s forwards; opacity: 0; }
        .uland-hero-line-3 { animation: uland-fade-up 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.3s forwards; opacity: 0; }
        .uland-hero-line-4 { animation: uland-fade-up 1.1s cubic-bezier(0.22, 1, 0.36, 1) 0.45s forwards; opacity: 0; }
        .uland-banner-bg { animation: uland-fade-in 1.6s ease-out forwards; }
        .uland-scroll-hint { animation: uland-scroll-hint 2.2s ease-in-out infinite; }
      `}</style>

      <div
        className="min-h-full font-sans text-stone-800 antialiased selection:bg-stone-300/50 selection:text-stone-900"
        style={{ backgroundColor: cream, color: ink }}
      >
        <SiteNav />

        <main>
          {/* Full-screen banner */}
          <section className="relative flex h-screen min-h-[640px] flex-col justify-end overflow-hidden">
            <div
              className="uland-banner-bg absolute inset-0 bg-gradient-to-br from-[#8f8779] via-[#b5aea2] to-[#ddd8cf]"
              aria-hidden
            />
            <div
              className="absolute inset-0 bg-[radial-gradient(ellipse_80%_60%_at_70%_20%,rgba(255,255,255,0.18),transparent)]"
              aria-hidden
            />
            <div
              className="absolute inset-0 bg-[linear-gradient(to_top,rgba(28,28,26,0.55)_0%,rgba(28,28,26,0.1)_45%,transparent_70%)]"
              aria-hidden
            />

            <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-24 pt-32 sm:px-10 sm:pb-28 lg:px-14 lg:pb-32">
              <p className="uland-hero-line text-[11px] font-medium tracking-[0.45em] text-stone-200/90 uppercase">
                Uland Floral Studio
              </p>
              <h1 className="uland-hero-line-2 mt-6 max-w-4xl text-[2.75rem] leading-[1.05] font-light tracking-[-0.03em] text-[#f7f4ef] sm:text-6xl md:text-7xl lg:text-[5.5rem]">
                The art of
                <br />
                <span className="font-normal italic">less</span>, in bloom.
              </h1>
              <p className="uland-hero-line-3 mt-8 max-w-md text-base leading-relaxed font-light text-stone-300/95 sm:text-lg">
                Botanical compositions for those who value silence, texture, and
                time.
              </p>
              <div className="uland-hero-line-4 mt-12 flex flex-wrap items-center gap-5 sm:mt-14">
                <a
                  href="#contact"
                  className="group inline-flex h-11 items-center gap-3 bg-[#f7f4ef] px-7 text-[12px] tracking-[0.1em] text-stone-900 uppercase transition-all duration-500 hover:bg-white hover:shadow-lg hover:shadow-stone-900/10 active:scale-[0.98]"
                >
                  Book a consultation
                  <span className="inline-block transition-transform duration-300 group-hover:translate-x-1">
                    →
                  </span>
                </a>
                <a
                  href="#portfolio"
                  className="text-[12px] tracking-[0.12em] text-stone-300/90 uppercase underline decoration-stone-500/50 underline-offset-[6px] transition-colors duration-300 hover:text-white hover:decoration-white/80"
                >
                  View portfolio
                </a>
              </div>
            </div>

            <div className="uland-scroll-hint absolute bottom-8 left-1/2 z-10 flex -translate-x-1/2 flex-col items-center gap-2">
              <span className="text-[10px] tracking-[0.3em] text-stone-300/80 uppercase">
                Scroll
              </span>
              <span className="block h-8 w-px bg-stone-300/60" />
            </div>
          </section>

          {/* Brand */}
          <section
            id="about"
            className="scroll-mt-28 border-t border-stone-400/20 bg-[#f2efe8] sm:scroll-mt-[72px] px-6 py-32 sm:px-10 sm:py-40 lg:px-14"
          >
            <div className="mx-auto grid max-w-7xl gap-16 lg:grid-cols-12 lg:gap-20">
              <div className="lg:col-span-5">
                <p className="text-[11px] tracking-[0.35em] text-stone-500 uppercase">
                  Philosophy
                </p>
                <h2 className="mt-6 text-3xl leading-[1.15] font-light tracking-[-0.02em] text-stone-900 sm:text-4xl lg:text-[2.75rem]">
                  A boutique atelier shaped by nature, restraint, and craft.
                </h2>
              </div>
              <div className="space-y-8 lg:col-span-6 lg:col-start-7">
                <p className="text-[17px] leading-[1.85] font-light text-stone-600">
                  Uland approaches floristry as a study in material and mood —
                  much like the quiet confidence of a well-made object. Each
                  stem is chosen for line and patina; each arrangement leaves
                  room to breathe.
                </p>
                <p className="text-[17px] leading-[1.85] font-light text-stone-600">
                  We serve weddings, private residences, galleries, and brands
                  who seek understatement over spectacle. Our work is seasonal,
                  tactile, and unmistakably human.
                </p>
                <dl className="grid grid-cols-2 gap-8 border-t border-stone-400/25 pt-10 sm:grid-cols-3">
                  <div className="group">
                    <dt className="text-[10px] tracking-[0.25em] text-stone-400 uppercase transition-colors duration-300 group-hover:text-stone-600">
                      Founded
                    </dt>
                    <dd className="mt-2 text-lg font-light text-stone-900">
                      2018
                    </dd>
                  </div>
                  <div className="group">
                    <dt className="text-[10px] tracking-[0.25em] text-stone-400 uppercase transition-colors duration-300 group-hover:text-stone-600">
                      Based in
                    </dt>
                    <dd className="mt-2 text-lg font-light text-stone-900">
                      Shanghai
                    </dd>
                  </div>
                  <div className="group col-span-2 sm:col-span-1">
                    <dt className="text-[10px] tracking-[0.25em] text-stone-400 uppercase transition-colors duration-300 group-hover:text-stone-600">
                      Approach
                    </dt>
                    <dd className="mt-2 text-lg font-light text-stone-900">
                      By appointment
                    </dd>
                  </div>
                </dl>
              </div>
            </div>
          </section>

          <PortfolioGallery />

          {/* Contact */}
          <section
            id="contact"
            className="scroll-mt-28 border-t border-stone-400/20 bg-[#e4e0d6] sm:scroll-mt-[72px] px-6 py-32 sm:px-10 sm:py-40 lg:px-14"
          >
            <div className="mx-auto max-w-7xl">
              <div className="grid gap-16 lg:grid-cols-2 lg:gap-24">
                <div>
                  <p className="text-[11px] tracking-[0.35em] text-stone-500 uppercase">
                    Contact
                  </p>
                  <h2 className="mt-6 text-3xl leading-snug font-light tracking-[-0.02em] text-stone-900 sm:text-4xl">
                    Begin your inquiry.
                  </h2>
                  <p className="mt-8 max-w-md text-[17px] leading-relaxed font-light text-stone-600">
                    Share your date, venue, and vision. Our studio responds
                    within two business days with availability and next steps.
                  </p>
                  <a
                    href="mailto:hello@uland.studio"
                    className="group mt-10 inline-flex items-center gap-3 text-xl tracking-tight text-stone-900 sm:text-2xl"
                  >
                    <span className="border-b border-stone-400/60 pb-1 transition-all duration-500 group-hover:border-stone-900">
                      hello@uland.studio
                    </span>
                    <span className="translate-x-0 opacity-40 transition-all duration-500 group-hover:translate-x-1 group-hover:opacity-100">
                      →
                    </span>
                  </a>
                </div>

                <div className="grid gap-12 sm:grid-cols-2 lg:grid-cols-1 lg:gap-10">
                  <div className="group border-t border-stone-400/25 pt-8 transition-colors duration-300 hover:border-stone-600/40">
                    <h3 className="text-[10px] tracking-[0.28em] text-stone-500 uppercase">
                      Studio
                    </h3>
                    <address className="mt-5 space-y-1 text-[15px] font-light not-italic leading-relaxed text-stone-700 transition-colors duration-300 group-hover:text-stone-900">
                      <p>12 Garden Lane, Suite 3</p>
                      <p>Shanghai, China</p>
                    </address>
                  </div>
                  <div className="group border-t border-stone-400/25 pt-8 transition-colors duration-300 hover:border-stone-600/40">
                    <h3 className="text-[10px] tracking-[0.28em] text-stone-500 uppercase">
                      Hours
                    </h3>
                    <dl className="mt-5 space-y-2 text-[15px] font-light text-stone-700">
                      <div className="flex justify-between gap-4 transition-colors duration-300 group-hover:text-stone-900">
                        <dt>Tue – Sat</dt>
                        <dd>10:00 – 18:00</dd>
                      </div>
                      <div className="flex justify-between gap-4 transition-colors duration-300 group-hover:text-stone-900">
                        <dt>Sun – Mon</dt>
                        <dd className="text-stone-500 group-hover:text-stone-700">
                          By appointment
                        </dd>
                      </div>
                    </dl>
                  </div>
                  <div className="group border-t border-stone-400/25 pt-8 sm:col-span-2 lg:col-span-1 transition-colors duration-300 hover:border-stone-600/40">
                    <h3 className="text-[10px] tracking-[0.28em] text-stone-500 uppercase">
                      Connect
                    </h3>
                    <ul className="mt-5 space-y-3 text-[15px] font-light">
                      <li>
                        <a
                          href="tel:+862100000000"
                          className="text-stone-700 underline decoration-stone-400/40 underline-offset-4 transition-all duration-300 hover:text-stone-900 hover:decoration-stone-900"
                        >
                          +86 21 0000 0000
                        </a>
                      </li>
                      <li>
                        <a
                          href="https://instagram.com"
                          className="text-stone-700 underline decoration-stone-400/40 underline-offset-4 transition-all duration-300 hover:text-stone-900 hover:decoration-stone-900"
                          target="_blank"
                          rel="noopener noreferrer"
                        >
                          @uland.studio
                        </a>
                      </li>
                    </ul>
                  </div>
                </div>
              </div>
            </div>
          </section>
        </main>

        <SiteFooter />
      </div>
    </>
  );
}
