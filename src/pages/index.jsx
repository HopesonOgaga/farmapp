import { useRef } from "react";
import Header from "../constant/header";
import Footer from "../constant/footer";
import Hero from "../components/Hero";
import Statement from "../components/landing/Statement";
import Chapter from "../components/landing/Chapter";
import FruitChapter from "../components/landing/FruitChapter";
import Marquee from "../components/landing/Marquee";
import Products from "../components/landing/Products";
import Sustainability from "../components/landing/Sustainability";
import Cta from "../components/landing/Cta";
import { useStoryScroll } from "../hooks/useStoryScroll";

export default function Index() {
  const rootRef = useRef(null);
  useStoryScroll(rootRef);

  return (
    <>
      <Header />

      {/* Sections are transparent; useStoryScroll fades this background between chapters. */}
      <main id="top" ref={rootRef} className="bg-forest">
        <div data-bg="#153131">
          <Hero />
        </div>

        <Statement />

        <Chapter
          id="businesses"
          number="01"
          eyebrow="The tree"
          title="It begins with patience."
          image="/images/story/palm-tree.jpg"
          alt="An oil palm tree heavy with ripening fruit bunches"
          bg="#eef3f2"
        >
          <p>
            An oil palm takes around three years before it bears its first fruit, and keeps giving for
            decades after.
          </p>
          <p>
            We tend every tree from seedling to maturity, so the land stays healthy and the harvest stays
            strong year after year.
          </p>
        </Chapter>

        <FruitChapter />

        <Chapter
          number="03"
          eyebrow="The harvest"
          title="From field to mill, while it's fresh."
          image="/images/story/harvest-truck.jpg"
          alt="Workers loading fresh fruit bunches onto a truck in the plantation"
          reverse
          bg="#eef3f2"
        >
          <p>
            Fruit bunches are cut by hand at peak ripeness and carried to the mill the same day. Freshness
            is what keeps the oil pure.
          </p>
          <p>It is careful, skilled work, done by people who know these trees best.</p>
        </Chapter>

        <Marquee />
        <Products />
        <Sustainability />
        <Cta />
      </main>

      <Footer />
    </>
  );
}
