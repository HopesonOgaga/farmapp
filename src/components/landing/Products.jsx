import { Droplet, Leaf, Wheat } from "lucide-react";
import Reveal from "../Reveal";

// Draft copy: the standard products of an oil palm farm. Confirm against what Elysium actually sells.
const PRODUCTS = [
  {
    icon: Droplet,
    name: "Crude Palm Oil",
    text: "Pressed from the fruit's orange flesh. The base of cooking oils, foods and everyday goods.",
  },
  {
    icon: Leaf,
    name: "Palm Kernel Oil",
    text: "From the seed at the heart of the nut. Valued in soaps, cosmetics and confectionery.",
  },
  {
    icon: Wheat,
    name: "Palm Kernel Cake",
    text: "What remains after the kernel is pressed: a protein-rich feed for livestock.",
  },
];

export default function Products() {
  return (
    <section
      id="products"
      data-bg="#ffffff"
      className="relative px-6 py-24 sm:py-32"
    >
      <div className="relative z-30 mx-auto max-w-7xl">
        <Reveal className="max-w-2xl">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-harvest">04 · What it becomes</p>
          <h2 className="font-['Playfair_Display'] text-4xl font-semibold leading-tight tracking-tight text-forest sm:text-5xl">
            One fruit, many lives.
          </h2>
          <p className="mt-6 text-lg leading-relaxed text-forest-muted">
            Nothing from the nut is wasted. Every part finds its way into something people use each day.
          </p>
        </Reveal>

        <Reveal className="mt-16 grid gap-6 md:grid-cols-3" stagger={0.15}>
          {PRODUCTS.map(({ icon: Icon, name, text }) => (
            <article
              key={name}
              className="group rounded-3xl border border-forest/10 bg-forest-soft p-8 transition-[translate,box-shadow,border-color] duration-500 hover:-translate-y-1 hover:border-harvest/40 hover:shadow-xl hover:shadow-forest/5"
            >
              <span className="inline-flex h-12 w-12 items-center justify-center rounded-full bg-forest text-harvest transition-colors group-hover:bg-harvest group-hover:text-main">
                <Icon size={20} />
              </span>
              <h3 className="mt-8 font-['Playfair_Display'] text-2xl font-semibold text-forest">{name}</h3>
              <p className="mt-3 leading-relaxed text-forest-muted">{text}</p>
            </article>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
