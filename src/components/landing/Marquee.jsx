const WORDS = ["Planted with patience", "Grown with care", "Harvested fresh", "Pressed with purpose"];

/** Endless band of words between chapters. Two copies side by side make the loop seamless. */
export default function Marquee() {
  const row = (hidden) => (
    <ul aria-hidden={hidden} className="flex shrink-0 items-center gap-10 pr-10">
      {WORDS.map((w) => (
        <li key={w} className="flex items-center gap-10 whitespace-nowrap">
          <span className="font-['Playfair_Display'] text-3xl italic text-main sm:text-5xl">{w}</span>
          <span className="h-2.5 w-2.5 rounded-full bg-forest" />
        </li>
      ))}
    </ul>
  );

  return (
    <div className="relative z-30 overflow-hidden bg-harvest py-8">
      <div className="flex w-max motion-safe:animate-marquee">
        {row(false)}
        {row(true)}
      </div>
    </div>
  );
}
