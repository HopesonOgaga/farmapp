import { useLayoutEffect, useRef, useState } from "react";
import { gsap } from "gsap";
import { Menu, X } from "lucide-react";

const links = [
  { label: "Our Businesses", href: "#businesses" },
  { label: "Our Products", href: "#products" },
  { label: "About Us", href: "#about" },
  { label: "Sustainability", href: "#sustainability" },
  { label: "For Investors", href: "#investors" },
  { label: "News", href: "#news" },
];

export default function Header() {
  const [open, setOpen] = useState(false);
  const headerRef = useRef(null);
  const menuRef = useRef(null);

  // Entrance: header slides down, then logo, links and button fade in one after another.
  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(headerRef.current, { yPercent: -100, duration: 0.7 })
        .from(headerRef.current.querySelectorAll("[data-animate]"), {
          y: -12,
          autoAlpha: 0,
          duration: 0.5,
          stagger: 0.06,
        }, "-=0.3");
    });
    return () => mm.revert();
  }, []);

  // Mobile menu: panel drops open and its links fade in one after another.
  useLayoutEffect(() => {
    if (!open || !menuRef.current) return;
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap
        .timeline({ defaults: { ease: "power3.out" } })
        .from(menuRef.current, { height: 0, duration: 0.35 })
        .from(menuRef.current.children, { x: -16, autoAlpha: 0, duration: 0.3, stagger: 0.04 }, "-=0.15");
    });
    return () => mm.revert();
  }, [open]);

  return (
    <header
      ref={headerRef}
      className="sticky top-0 z-50 border-b border-stone-200 bg-white/90 backdrop-blur"
    >
      <nav className="mx-auto flex h-16 max-w-7xl items-center justify-between px-6">
        <a
          data-animate
          href="/"
          className="font-['Playfair_Display'] text-xl font-semibold tracking-tight text-[#153131]"
        >
          Elysium Farms
        </a>

        <ul className="hidden items-center gap-8 lg:flex">
          {links.map((link) => (
            <li key={link.label} data-animate>
              <a
                href={link.href}
                className="group relative text-sm font-medium text-stone-600 transition-colors hover:text-[#153131]"
              >
                {link.label}
                <span className="absolute -bottom-1 left-0 h-px w-full origin-left scale-x-0 bg-[#153131] transition-transform duration-300 group-hover:scale-x-100" />
              </a>
            </li>
          ))}
        </ul>

        <a
          data-animate
          href="#contact"
          className="hidden rounded-full bg-[#153131] px-5 py-2 text-sm font-medium text-white transition-colors hover:bg-[#1f4545] lg:inline-block"
        >
          Contact
        </a>

        <button
          data-animate
          type="button"
          onClick={() => setOpen((o) => !o)}
          aria-label={open ? "Close menu" : "Open menu"}
          aria-expanded={open}
          className="rounded-md p-2 text-[#153131] lg:hidden"
        >
          {open ? <X size={24} /> : <Menu size={24} />}
        </button>
      </nav>

      {open && (
        <ul ref={menuRef} className="overflow-hidden border-t border-stone-200 px-6 py-4 lg:hidden">
          {[...links, { label: "Contact", href: "#contact" }].map((link) => (
            <li key={link.label}>
              <a
                href={link.href}
                onClick={() => setOpen(false)}
                className="block py-2.5 text-base font-medium text-stone-700 hover:text-[#153131]"
              >
                {link.label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}
