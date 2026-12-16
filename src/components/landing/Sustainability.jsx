import Reveal from "../Reveal";

// Draft commitments: replace with Elysium's real policies before launch.
const PILLARS = [
  {
    title: "Forests stay standing",
    text: "We grow on land already cleared for farming, never by cutting into primary forest.",
  },
  {
    title: "Communities grow with us",
    text: "Fair work, local hiring and support for the smallholders who farm beside us.",
  },
  {
    title: "Nothing goes to waste",
    text: "Empty bunches and fronds go back to the soil as mulch, feeding the next harvest.",
  },
];

export default function Sustainability() {
  return (
    <section
      id="sustainability"
      data-bg="#153131"
      className="relative px-6 py-24 sm:py-32"
    >
      <div className="relative z-30 mx-auto max-w-7xl">
        <Reveal className="mx-auto max-w-2xl text-center">
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.25em] text-harvest">05 · How we farm</p>
          <h2 className="font-['Playfair_Display'] text-4xl font-semibold leading-tight tracking-tight text-main sm:text-5xl">
            Taking only what the land can give back.
          </h2>
        </Reveal>

        <Reveal className="mt-16 grid gap-px overflow-hidden rounded-3xl bg-forest-soft/10 md:grid-cols-3" stagger={0.15}>
          {PILLARS.map((p, i) => (
            <div key={p.title} className="bg-forest p-8 sm:p-10">
              <span className="font-['Playfair_Display'] text-5xl text-harvest/80">0{i + 1}</span>
              <h3 className="mt-6 text-xl font-semibold text-main">{p.title}</h3>
              <p className="mt-3 leading-relaxed text-forest-soft/70">{p.text}</p>
            </div>
          ))}
        </Reveal>
      </div>
    </section>
  );
}
