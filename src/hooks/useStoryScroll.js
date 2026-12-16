import { useLayoutEffect } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Scroll choreography for the landing page, inside `rootRef`:
 * - [data-bg="#hex"]: when the section reaches the middle of the screen,
 *   the page background fades to this colour.
 * - [data-parallax]: images drift slightly as you scroll past them.
 * - [data-words]: each child <span> brightens as you scroll through it.
 */
export function useStoryScroll(rootRef) {
  useLayoutEffect(() => {
    const root = rootRef.current;
    if (!root) return;
    const mm = gsap.matchMedia();

    mm.add(
      { motion: "(prefers-reduced-motion: no-preference)", reduce: "(prefers-reduced-motion: reduce)" },
      ({ conditions }) => {
        root.querySelectorAll("[data-bg]").forEach((section) => {
          ScrollTrigger.create({
            trigger: section,
            start: "top 55%",
            end: "bottom 55%",
            onToggle: (self) => {
              if (!self.isActive) return;
              gsap.to(root, {
                backgroundColor: section.dataset.bg,
                duration: conditions.reduce ? 0 : 0.8,
                ease: "power2.out",
                overwrite: true,
              });
            },
          });
        });

        if (conditions.reduce) return;

        root.querySelectorAll("[data-parallax]").forEach((img) => {
          gsap.fromTo(
            img,
            // Images are 120% tall and start 10% above their frame, so ±5% never shows a gap.
            { yPercent: -5 },
            {
              yPercent: 5,
              ease: "none",
              scrollTrigger: { trigger: img.parentElement, start: "top bottom", end: "bottom top", scrub: true },
            }
          );
        });

        root.querySelectorAll("[data-words]").forEach((el) => {
          gsap.fromTo(
            el.querySelectorAll("span"),
            { opacity: 0.15 },
            {
              opacity: 1,
              stagger: 0.1,
              ease: "none",
              scrollTrigger: { trigger: el, start: "top 80%", end: "bottom 45%", scrub: true },
            }
          );
        });
      }
    );

    return () => mm.revert();
  }, [rootRef]);
}
