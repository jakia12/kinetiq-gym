"use client";

import { useEffect, useRef } from "react";

// Exact assets from your Webflow export
const ROW1 = [
  "https://cdn.prod.website-files.com/68075440b629ae072b955885/681c9b24dd864409373106b5_About%20Hero%20Item%20Image.png",
  "https://cdn.prod.website-files.com/68075440b629ae072b955885/681c9b2413a1f48b2d170ea4_About%20Hero%20Item%20Image-1.png",
  "https://cdn.prod.website-files.com/68075440b629ae072b955885/681c9b24e079d82e2fd58234_About%20Hero%20Item%20Image-2.png",
  "https://cdn.prod.website-files.com/68075440b629ae072b955885/681c9b24e216945ef2075986_About%20Hero%20Item%20Image-3.png",
];

const ROW2 = [
  "https://cdn.prod.website-files.com/68075440b629ae072b955885/681c9b249c4420e020b2c098_About%20Hero%20Item%20Image-4.png",
  "https://cdn.prod.website-files.com/68075440b629ae072b955885/681c9b25174454af7d5f5e4a_About%20Hero%20Item%20Image-5.png",
  "https://cdn.prod.website-files.com/68075440b629ae072b955885/681c9b2537ccd2dc67dd45db_About%20Hero%20Item%20Image-6.png",
  "https://cdn.prod.website-files.com/68075440b629ae072b955885/681c9b25fe6dad76fd6baab6_About%20Hero%20Item%20Image-7.png",
];

export default function AboutHero() {
  const sectionRef = useRef(null);
  const row1Ref = useRef(null);
  const row2Ref = useRef(null);

  useEffect(() => {
    const section = sectionRef.current;
    const r1 = row1Ref.current;
    const r2 = row2Ref.current;
    if (!section || !r1 || !r2) return;

    // tune these to match the OG “drift” distance
    const MAX_SHIFT_ROW1 = 160; // px (moves left as you scroll down)
    const MAX_SHIFT_ROW2 = 160; // px (moves right as you scroll down)

    let raf = 0;

    const clamp = (v, a, b) => Math.max(a, Math.min(b, v));

    const update = () => {
      const rect = section.getBoundingClientRect();
      const vh = window.innerHeight;

      // progress of this section while it’s in view (0..1)
      // 0 when the section just enters; 1 near leaving
      const total = rect.height + vh; // buffer so motion starts before fully in view
      const seen = vh - rect.top; // how much has scrolled into view
      const progress = clamp(seen / total, 0, 1);

      // translate rows in opposite directions
      const x1 = -progress * MAX_SHIFT_ROW1; // left
      const x2 = progress * MAX_SHIFT_ROW2; // right

      r1.style.transform = `translate3d(${x1}px,0,0)`;
      r2.style.transform = `translate3d(${x2}px,0,0)`;
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, []);

  return (
    <header className="about-hero" ref={sectionRef}>
      <div className="container">
        <div className="about-hero-wrapper">
          <div className="about-hero-top-wrapper">
            <div className="about-hero-title-wrap">
              <h1 className="about-hero-title">
                Crafting strong physiques{" "}
                <span className="about-hero-title-mark">for two decades</span>
              </h1>
            </div>
            <div className="about-hero-text-wrap">
              <p className="about-hero-text">
                Helping clients build strength and confidence through expert
                coaching. Guiding clients to strength and confidence.
              </p>
            </div>
          </div>
        </div>
      </div>

      {/* scroll-driven rows — keeping your exact class names */}
      <div className="about-hero-bottom-wrapper">
        <div className="about-hero-image-carousel-wrapper">
          <div
            className="about-hero-image-carousel-item-wrapper carousel-item-one"
            ref={row1Ref}
          >
            {ROW1.map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                className="item-image"
                loading="lazy"
              />
            ))}
          </div>

          <div
            className="about-hero-image-carousel-item-wrapper carousel-item-two"
            ref={row2Ref}
          >
            {ROW2.map((src, i) => (
              <img
                key={i}
                src={src}
                alt=""
                className="item-image"
                loading="lazy"
              />
            ))}
          </div>
        </div>
      </div>
    </header>
  );
}
