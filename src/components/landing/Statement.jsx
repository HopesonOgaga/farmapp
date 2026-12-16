const STATEMENT =
  "We believe the best things grow slowly. Every palm we plant is a promise: to the land, to the people who tend it, and to everyone who depends on what it gives.";

/** Large opening statement; each word brightens as you scroll (see useStoryScroll). */
export default function Statement() {
  return (
    <section
      id="about"
      data-bg="#153131"
      className="relative px-6 py-32 sm:py-44"
    >
      <div className="relative z-30 mx-auto max-w-5xl">
        <p className="mb-8 text-xs font-semibold uppercase tracking-[0.25em] text-harvest">Our story</p>
        <p
          data-words
          className="font-['Playfair_Display'] text-3xl leading-snug text-forest-soft sm:text-5xl sm:leading-tight"
        >
          {STATEMENT.split(" ").map((word, i) => (
            <span key={i}>{word} </span>
          ))}
        </p>
      </div>
    </section>
  );
}
