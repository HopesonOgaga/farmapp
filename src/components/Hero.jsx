import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ArrowRight, Leaf } from "lucide-react";

// 720p, no audio, ~3.9 MB (compressed from the 4K original "hero section.mp4").
const HERO_VIDEO = "/videos/hero.mp4";
// First frame of the video, shown while it loads.
const HERO_POSTER = "/videos/hero-poster.jpg";

export default function Hero() {
  const sectionRef = useRef(null);
  const videoRef = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      const q = gsap.utils.selector(sectionRef);
      gsap
        .timeline({ defaults: { ease: "power3.out" }, delay: 0.5 })
        .from(videoRef.current, { scale: 1.15, duration: 2.2, ease: "power2.out" }, 0)
        .from(q("[data-hero]"), { y: 28, autoAlpha: 0, duration: 0.9, stagger: 0.12 }, 0.2);
    });

    // No moving background for people who ask for reduced motion.
    mm.add("(prefers-reduced-motion: reduce)", () => {
      videoRef.current?.pause();
    });

    return () => mm.revert();
  }, []);

  return (
    <section
      ref={sectionRef}
      className="relative isolate flex h-[calc(100svh-4rem)] min-h-[560px] items-center overflow-hidden bg-forest"
    >
      {/* Background video, slightly blurred and scaled so the blur never shows a hard edge */}
      <video
        ref={videoRef}
        className="absolute inset-0 -z-20 h-full w-full scale-105 object-cover blur-[1px]"
        src={HERO_VIDEO}
        poster={HERO_POSTER}
        autoPlay
        muted
        loop
        playsInline
        preload="auto"
        aria-hidden="true"
      />

      {/* Forest-tinted overlays keep the text readable */}
      <div className="absolute inset-0 -z-10 bg-gradient-to-r from-forest/85 via-forest/50 to-forest/10" />
      <div className="absolute inset-x-0 bottom-0 -z-10 h-1/3 bg-gradient-to-t from-forest/70 to-transparent" />

      <div className="mx-auto w-full max-w-7xl px-6">
        <div className="max-w-2xl">
          

          <h1
            data-hero
            className="font-['Playfair_Display'] text-4xl font-semibold leading-[1.1] tracking-tight text-main sm:text-5xl lg:text-7xl"
          >
            Farming the future,
            <br />
            naturally.
          </h1>

          <p data-hero className="mt-6 max-w-lg text-base leading-relaxed text-forest-soft/85 sm:text-lg">
            Elysium Farms is a farm built for the future, growing with care to bring you
            closer to natural well-being.
          </p>

          <div data-hero className="mt-10 flex flex-wrap items-center gap-x-6 gap-y-4">
            <a
              href="#contact"
              className="group inline-flex items-center gap-2 rounded-full bg-harvest px-6 py-3 text-sm font-semibold text-main shadow-lg shadow-harvest/20 transition-colors hover:bg-harvest-hover"
            >
              Get started
          
            </a>
          
          </div>
        </div>
      </div>
    </section>
  );
}
