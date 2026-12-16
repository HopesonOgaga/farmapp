import { useEffect } from "react";
import { Outlet, useLocation } from "react-router-dom";
import Lenis from "lenis";
import "lenis/dist/lenis.css";
import { gsap } from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

let lenis: Lenis | null = null;

/** Root layout: Lenis smooth scrolling (synced with GSAP) and scroll-to-top on route change. */
export function ScrollToTopLayout() {
  const { pathname } = useLocation();

  useEffect(() => {
    // Keep native scrolling for people who ask for reduced motion.
    if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return;

    // anchors: "#section" links glide there, stopping below the 64px sticky header.
    lenis = new Lenis({ duration: 1.1, smoothWheel: true, anchors: { offset: -64 } });

    // Drive Lenis from GSAP's ticker so ScrollTrigger animations stay in sync.
    lenis.on("scroll", ScrollTrigger.update);
    const tick = (time: number) => lenis?.raf(time * 1000);
    gsap.ticker.add(tick);
    gsap.ticker.lagSmoothing(0);

    return () => {
      gsap.ticker.remove(tick);
      lenis?.destroy();
      lenis = null;
    };
  }, []);

  useEffect(() => {
    if (lenis) lenis.scrollTo(0, { immediate: true });
    else window.scrollTo(0, 0);
    ScrollTrigger.refresh();
  }, [pathname]);

  return <Outlet />;
}
