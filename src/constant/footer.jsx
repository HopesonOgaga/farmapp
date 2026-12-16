import { ArrowUp, ArrowUpRight } from "lucide-react";

const COLUMNS = [
  {
    title: "Company",
    links: [
      { label: "About Us", href: "#about" },
      { label: "Our Businesses", href: "#businesses" },
      { label: "News", href: "#news" },
    ],
  },
  {
    title: "Explore",
    links: [
      { label: "Our Products", href: "#products" },
      { label: "Sustainability", href: "#sustainability" },
      { label: "For Investors", href: "#investors" },
    ],
  },
];

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer id="contact" className="relative z-30 overflow-hidden bg-forest text-forest-soft">
      <div className="mx-auto max-w-7xl px-6 pt-20 pb-10 sm:pt-28">
        <div className="grid gap-14 lg:grid-cols-12">
          <div className="lg:col-span-5">
            <p className="font-['Playfair_Display'] text-3xl font-semibold leading-snug text-main sm:text-4xl">
              Rooted in the land.
              <br />
              Growing for the future.
            </p>
            <a
              href="mailto:hello@elysiumfarms.com"
              className="group mt-8 inline-flex items-center gap-2 rounded-full bg-harvest px-6 py-3 text-sm font-semibold text-main transition-colors hover:bg-harvest-hover"
            >
              Contact us
              <ArrowUpRight size={16} className="transition-transform group-hover:-translate-y-0.5 group-hover:translate-x-0.5" />
            </a>
          </div>

          {COLUMNS.map((col) => (
            <nav key={col.title} aria-label={col.title} className="lg:col-span-2">
              <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-harvest">{col.title}</h3>
              <ul className="mt-5 space-y-3">
                {col.links.map((link) => (
                  <li key={link.label}>
                    <a href={link.href} className="text-forest-soft/75 transition-colors hover:text-main">
                      {link.label}
                    </a>
                  </li>
                ))}
              </ul>
            </nav>
          ))}

          <div className="lg:col-span-3">
            <h3 className="text-xs font-semibold uppercase tracking-[0.25em] text-harvest">Get in touch</h3>
            <ul className="mt-5 space-y-3 text-forest-soft/75">
              <li>
                <a href="mailto:hello@elysiumfarms.com" className="transition-colors hover:text-main">
                  hello@elysiumfarms.com
                </a>
              </li>
              <li>Your address here</li>
            </ul>
          </div>
        </div>

        {/* Oversized wordmark */}
        <p
          aria-hidden="true"
          className="mt-20 select-none whitespace-nowrap text-center font-['Playfair_Display'] text-[15vw] font-semibold leading-none tracking-tighter text-forest-soft/[0.07] lg:text-[11.5rem]"
        >
          Elysium Farms
        </p>

        <div className="mt-8 flex flex-col-reverse items-start justify-between gap-6 border-t border-forest-soft/10 pt-8 text-sm text-forest-soft/50 sm:flex-row sm:items-center">
          <p>© {year} Elysium Farms. All rights reserved.</p>
          <div className="flex items-center gap-6">
            <a href="/privacy" className="transition-colors hover:text-main">Privacy</a>
            <a href="/terms" className="transition-colors hover:text-main">Terms</a>
            <a
              href="#top"
              aria-label="Back to top"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-forest-soft/20 text-forest-soft transition-colors hover:border-harvest hover:bg-harvest hover:text-main"
            >
              <ArrowUp size={16} />
            </a>
          </div>
        </div>
      </div>
    </footer>
  );
}
