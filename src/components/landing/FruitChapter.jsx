import Reveal from "../Reveal";

const PARTS = [
  { name: "Mesocarp", text: "The fleshy orange outer layer. Pressed, it gives crude palm oil." },
  { name: "Kernel", text: "The seed inside the shell. It gives palm kernel oil and kernel cake." },
];

/** The fruit's chapter, on a dark background: text on the left, bunch close-up on the right. */
export default function FruitChapter() {
  return (
    <section id="the-fruit" data-bg="#1a1210" className="relative px-6 py-24 sm:py-32">
      <div className="mx-auto grid max-w-7xl items-center gap-12 lg:grid-cols-2 lg:gap-20">
        <Reveal className="relative z-30 max-w-lg">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-harvest">02 · The fruit</p>
          <h2 className="font-['Playfair_Display'] text-4xl font-semibold leading-tight tracking-tight text-main sm:text-6xl">
            Small fruit.
            <br />
            Everything starts here.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-forest-soft/80">
            Each bunch carries over a thousand of these fruitlets, ripening from black to a deep sunset
            orange. One small nut holds two very different oils.
          </p>

          <dl className="mt-10 space-y-6 border-l border-harvest/40 pl-6">
            {PARTS.map((part) => (
              <div key={part.name}>
                <dt className="font-semibold text-main">{part.name}</dt>
                <dd className="mt-1 text-forest-soft/70">{part.text}</dd>
              </div>
            ))}
          </dl>
        </Reveal>

        <div className="relative aspect-square overflow-hidden rounded-3xl">
          <img
            data-parallax
            src="/images/story/fruit-bunches.jpg"
            alt="Ripe oil palm fruit bunches growing at the base of the fronds"
            loading="lazy"
            className="absolute inset-x-0 -top-[10%] h-[120%] w-full object-cover"
          />
        </div>
      </div>
    </section>
  );
}
