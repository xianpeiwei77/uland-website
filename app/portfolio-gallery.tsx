import Image from "next/image";

export type PortfolioCategory =
  | "Wedding"
  | "Birthday"
  | "Opening"
  | "Luxury Bouquet"
  | "Event Design"
  | "Seasonal Collection";

type PortfolioItem = {
  id: string;
  category: PortfolioCategory;
  title: string;
  subtitle: string;
  image: string;
  aspect: string;
};

const portfolioItems: PortfolioItem[] = [
  {
    id: "wedding-1",
    category: "Wedding",
    title: "Ivory Arbor",
    subtitle: "Ceremony arch & aisle",
    image: "/portfolio/wedding.svg",
    aspect: "aspect-[4/5]",
  },
  {
    id: "wedding-2",
    category: "Wedding",
    title: "Garden Vows",
    subtitle: "Bridal bouquet",
    image: "/portfolio/wedding.svg",
    aspect: "aspect-[3/5]",
  },
  {
    id: "birthday-1",
    category: "Birthday",
    title: "Soft Celebration",
    subtitle: "Table centerpiece",
    image: "/portfolio/birthday.svg",
    aspect: "aspect-[5/6]",
  },
  {
    id: "birthday-2",
    category: "Birthday",
    title: "Pale Blush",
    subtitle: "Gift arrangement",
    image: "/portfolio/birthday.svg",
    aspect: "aspect-square",
  },
  {
    id: "opening-1",
    category: "Opening",
    title: "Grand Entrance",
    subtitle: "Welcome installation",
    image: "/portfolio/opening.svg",
    aspect: "aspect-[4/6]",
  },
  {
    id: "opening-2",
    category: "Opening",
    title: "First Bloom",
    subtitle: "Reception florals",
    image: "/portfolio/opening.svg",
    aspect: "aspect-[3/4]",
  },
  {
    id: "luxury-1",
    category: "Luxury Bouquet",
    title: "Noir Petals",
    subtitle: "Hand-tied bouquet",
    image: "/portfolio/luxury-bouquet.svg",
    aspect: "aspect-[4/5]",
  },
  {
    id: "luxury-2",
    category: "Luxury Bouquet",
    title: "Silk & Stem",
    subtitle: "Bespoke commission",
    image: "/portfolio/luxury-bouquet.svg",
    aspect: "aspect-[5/7]",
  },
  {
    id: "event-1",
    category: "Event Design",
    title: "Gallery Night",
    subtitle: "Spatial styling",
    image: "/portfolio/event-design.svg",
    aspect: "aspect-[3/5]",
  },
  {
    id: "event-2",
    category: "Event Design",
    title: "Muted Stage",
    subtitle: "Corporate event",
    image: "/portfolio/event-design.svg",
    aspect: "aspect-[4/5]",
  },
  {
    id: "seasonal-1",
    category: "Seasonal Collection",
    title: "Early Spring",
    subtitle: "Limited edition",
    image: "/portfolio/seasonal.svg",
    aspect: "aspect-[3/4]",
  },
  {
    id: "seasonal-2",
    category: "Seasonal Collection",
    title: "Late Harvest",
    subtitle: "Autumn edit",
    image: "/portfolio/seasonal.svg",
    aspect: "aspect-[5/6]",
  },
];

const categories: PortfolioCategory[] = [
  "Wedding",
  "Birthday",
  "Opening",
  "Luxury Bouquet",
  "Event Design",
  "Seasonal Collection",
];

export function PortfolioGallery() {
  return (
    <section
      id="portfolio"
      className="scroll-mt-28 px-6 py-32 sm:scroll-mt-[72px] sm:px-10 sm:py-40 lg:px-14"
    >
      <div className="mx-auto max-w-7xl">
        <div className="flex flex-col justify-between gap-8 lg:flex-row lg:items-end">
          <div className="max-w-xl">
            <p className="text-[11px] tracking-[0.35em] text-stone-500 uppercase">
              Portfolio
            </p>
            <h2 className="mt-5 text-3xl font-light tracking-[-0.02em] text-stone-900 sm:text-4xl">
              Floral works
            </h2>
            <p className="mt-5 text-[15px] leading-relaxed font-light text-stone-500">
              Curated arrangements across weddings, celebrations, and seasonal
              commissions — composed with quiet precision.
            </p>
          </div>

          <ul className="flex flex-wrap gap-2 lg:max-w-md lg:justify-end">
            {categories.map((cat) => (
              <li
                key={cat}
                className="border border-stone-400/30 px-3 py-1.5 text-[10px] tracking-[0.12em] text-stone-600 uppercase"
              >
                {cat}
              </li>
            ))}
          </ul>
        </div>

        <div className="mt-16 columns-1 gap-6 sm:mt-20 md:columns-2 md:gap-7 lg:columns-3 lg:gap-8">
          {portfolioItems.map((item) => (
            <article
              key={item.id}
              className="group mb-6 break-inside-avoid md:mb-7 lg:mb-8"
            >
              <div className="relative overflow-hidden bg-stone-200/40">
                <div
                  className={`relative ${item.aspect} w-full overflow-hidden`}
                >
                  <Image
                    src={item.image}
                    alt={`${item.category} — ${item.title}`}
                    fill
                    unoptimized
                    className="object-cover transition-transform duration-700 ease-[cubic-bezier(0.22,1,0.36,1)] group-hover:scale-[1.04]"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, 33vw"
                  />
                </div>
                <div
                  className="pointer-events-none absolute inset-0 bg-stone-900/0 transition-colors duration-500 group-hover:bg-stone-900/10"
                  aria-hidden
                />
                <div className="absolute inset-0 flex items-center justify-center opacity-0 transition-opacity duration-500 group-hover:opacity-100">
                  <span className="border border-[#f7f4ef]/70 px-5 py-2 text-[11px] tracking-[0.2em] text-[#f7f4ef] uppercase backdrop-blur-sm">
                    View
                  </span>
                </div>
              </div>
              <div className="mt-4 flex items-start justify-between gap-4 border-b border-transparent pb-4 transition-all duration-500 group-hover:border-stone-400/30">
                <div>
                  <p className="text-[10px] tracking-[0.22em] text-stone-400 uppercase transition-colors duration-300 group-hover:text-stone-600">
                    {item.category}
                  </p>
                  <h3 className="mt-1.5 text-base font-medium tracking-tight text-stone-900">
                    {item.title}
                  </h3>
                  <p className="mt-1 text-[13px] font-light text-stone-500">
                    {item.subtitle}
                  </p>
                </div>
                <span className="mt-1 shrink-0 text-stone-400 opacity-0 transition-all duration-500 group-hover:opacity-100">
                  →
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
