import { useLayoutEffect, useRef } from "react";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

/**
 * Fades its children up when they scroll into view.
 * Direct children animate one after another (stagger).
 *
 * <Reveal as="section" className="py-24">
 *   <h2>Title</h2>
 *   <p>Text</p>
 * </Reveal>
 */
export default function Reveal({ as: Tag = "div", children, y = 32, stagger = 0.12, delay = 0, ...props }) {
  const ref = useRef(null);

  useLayoutEffect(() => {
    const mm = gsap.matchMedia();
    mm.add("(prefers-reduced-motion: no-preference)", () => {
      gsap.from(ref.current.children, {
        y,
        autoAlpha: 0,
        duration: 0.8,
        ease: "power3.out",
        stagger,
        delay,
        scrollTrigger: { trigger: ref.current, start: "top 85%", once: true },
      });
    });
    return () => mm.revert();
  }, [y, stagger, delay]);

  return (
    <Tag ref={ref} {...props}>
      {children}
    </Tag>
  );
}
