import Reveal from "../Reveal";

/**
 * One chapter of the story: a large photo beside text.
 * `bg` sets the page background colour for this chapter (see useStoryScroll).
 */
export default function Chapter({ id, number, eyebrow, title, children, image, alt, reverse = false, dark = false, bg }) {
  return (
    <section id={id} data-bg={bg} className="relative px-6 py-24 sm:py-32">
      <div
        className={`mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20 ${
          reverse ? "lg:[&>*:first-child]:order-2" : ""
        }`}
      >
        <div className="relative z-10 aspect-[4/5] overflow-hidden rounded-3xl sm:aspect-[5/4] lg:aspect-[4/5]">
          <img
            data-parallax
            src={image}
            alt={alt}
            loading="lazy"
            className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover"
          />
        </div>

        <Reveal className="relative z-30 max-w-xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-harvest">
            {number} · {eyebrow}
          </p>
          <h2
            className={`font-['Playfair_Display'] text-4xl font-semibold leading-tight tracking-tight sm:text-5xl ${
              dark ? "text-main" : "text-forest"
            }`}
          >
            {title}
          </h2>
          <div className={`mt-6 space-y-4 text-lg leading-relaxed ${dark ? "text-forest-soft/80" : "text-forest-muted"}`}>
            {children}
          </div>
        </Reveal>
      </div>
    </section>
  );
}
