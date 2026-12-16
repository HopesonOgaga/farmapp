import { ArrowRight } from "lucide-react";
import Reveal from "../Reveal";

/** Closing invitation before the footer. */
export default function Cta() {
  return (
    <section
      id="investors"
      data-bg="#eef3f2"
      className="relative px-6 py-32 sm:py-44"
    >
      <Reveal className="relative z-30 mx-auto max-w-3xl text-center">
        <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-harvest">06 · Grow with us</p>
        <h2 className="font-['Playfair_Display'] text-4xl font-semibold leading-tight tracking-tight text-forest sm:text-6xl">
          The next harvest is already growing.
        </h2>
        <p className="mx-auto mt-6 max-w-xl text-lg leading-relaxed text-forest-muted">
          Whether you're buying, partnering or investing, we'd love to hear from you.
        </p>
        <div className="mt-10 flex flex-wrap items-center justify-center gap-4">
          <a
            href="#contact"
            className="group inline-flex items-center gap-2 rounded-full bg-harvest px-7 py-3.5 text-sm font-semibold text-main shadow-lg shadow-harvest/25 transition-colors hover:bg-harvest-hover"
          >
            Get in touch
            <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
          </a>
          <a
            href="#products"
            className="rounded-full border border-forest/20 px-7 py-3.5 text-sm font-semibold text-forest transition-colors hover:border-forest hover:bg-forest hover:text-main"
          >
            See our products
          </a>
        </div>
      </Reveal>
    </section>
  );
}
