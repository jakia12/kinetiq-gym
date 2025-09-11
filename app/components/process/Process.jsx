"use client";

import { useEffect, useRef } from "react";

export default function Process() {
  const stickyRef = useRef(null);
  const cardsRef = useRef([]);

  useEffect(() => {
    const mql = window.matchMedia("(max-width: 991px)"); // same breakpoint the design switches layouts
    let raf = 0;

    const lerp = (a, b, t) => a + (b - a) * t;
    const clamp = (v, min, max) => Math.max(min, Math.min(max, v));

    const update = () => {
      const sticky = stickyRef.current;
      if (!sticky) return;

      // On mobile/tablet, restore default (no sticky animation)
      if (mql.matches) {
        cardsRef.current.forEach((el) => {
          if (!el) return;
          el.style.opacity = "";
          el.style.transform = "";
          el.style.zIndex = "";
        });
        return;
      }

      const container = sticky.closest(".process-content-wrapper");
      if (!container) return;

      const vpH = window.innerHeight;
      const total = Math.max(container.offsetHeight - vpH, 1); // scrollable distance
      const rect = container.getBoundingClientRect();
      const scrolled = clamp(-rect.top, 0, total);
      const progress = scrolled / total; // 0 → 1

      const CARDS = cardsRef.current.filter(Boolean);
      const N = CARDS.length; // 3
      const transitions = N - 1; // 2
      // Which transition are we in (0→1 or 1→2), and local progress 0..1 within that transition
      const t = progress * transitions; // 0..2
      const idx = clamp(Math.floor(t), 0, transitions - 1); // 0 or 1
      const local = t - idx; // 0..1

      // Parameters for the “hand-off” look
      const SHIFT = 24; // px vertical shift (matches Webflow’s subtle slide)
      const MIN_SCALE = 0.985; // slight scale while off
      const zTop = 3,
        zMid = 2,
        zLow = 1;

      CARDS.forEach((el, i) => {
        // defaults: off (below)
        let opacity = 0;
        let y = SHIFT;
        let scale = MIN_SCALE;
        let z = zLow;

        if (i < idx) {
          // fully gone upward
          opacity = 0;
          y = -SHIFT;
          scale = MIN_SCALE;
          z = zLow;
        } else if (i === idx) {
          // top card easing out
          opacity = lerp(1, 0, local);
          y = lerp(0, -SHIFT, local);
          scale = lerp(1, MIN_SCALE, local);
          z = zTop;
        } else if (i === idx + 1) {
          // next card easing in
          opacity = lerp(0, 1, local);
          y = lerp(SHIFT, 0, local);
          scale = lerp(MIN_SCALE, 1, local);
          z = zMid;
        } else {
          // not yet arrived: sit below
          opacity = 0;
          y = SHIFT;
          scale = MIN_SCALE;
          z = zLow;
        }

        el.style.opacity = String(opacity);
        el.style.transform = `translateY(${y}px) scale(${scale})`;
        el.style.zIndex = String(z);
      });
    };

    const onScroll = () => {
      cancelAnimationFrame(raf);
      raf = requestAnimationFrame(update);
    };

    update();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    mql.addEventListener("change", onScroll);

    return () => {
      cancelAnimationFrame(raf);
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
      mql.removeEventListener("change", onScroll);
    };
  }, []);

  return (
    <section className="process">
      <div className="container">
        <div className="process-title-wrap">
          <h2 className="process-title">
            The 3-Step
            <br />
            <span className="process-title-mark">Fitness Journey</span>
          </h2>
        </div>

        <div className="process-content-wrapper">
          <div ref={stickyRef} className="process-content-sticky-wrapper">
            <div className="process-cards-wrapper">
              {/* 1 → Book Discovery Call */}
              <div
                className="process-single-card process-single-card-three"
                ref={(el) => (cardsRef.current[0] = el)}
              >
                <div className="process-card-grid-wrap">
                  <div className="process-left-content-wrap three">
                    <div className="process-card-title-wrap">
                      <h3 className="process-card-title process-card-title-one">
                        Book Discovery Call
                      </h3>
                    </div>
                    <div className="process-card-content-wrap">
                      <p className="process-card-text process-card-text-one">
                        Schedule your free discovery call to discuss goals,
                      </p>
                      <div className="process-card-number process-card-number-one">
                        1
                      </div>
                    </div>
                  </div>
                  <div className="process-card-right-image-wrap">
                    <img
                      className="process-card-image"
                      loading="lazy"
                      sizes="(max-width: 880px) 100vw, 880px"
                      src="https://cdn.prod.website-files.com/68075440b629ae072b955885/6829a1caa2eed4580fac5818_Card%20Image-2.png"
                      srcSet="
                        https://cdn.prod.website-files.com/68075440b629ae072b955885/6829a1caa2eed4580fac5818_Card%20Image-2-p-500.png 500w,
                        https://cdn.prod.website-files.com/68075440b629ae072b955885/6829a1caa2eed4580fac5818_Card%20Image-2-p-800.png 800w,
                        https://cdn.prod.website-files.com/68075440b629ae072b955885/6829a1caa2eed4580fac5818_Card%20Image-2.png 880w
                      "
                      alt=""
                    />
                  </div>
                </div>
              </div>

              {/* 2 → Custom Training Plan */}
              <div
                className="process-single-card process-single-card-two"
                ref={(el) => (cardsRef.current[1] = el)}
              >
                <div className="process-card-grid-wrap">
                  <div className="process-left-content-wrap two">
                    <div className="process-card-title-wrap">
                      <h3 className="process-card-title">
                        Custom Training Plan
                      </h3>
                    </div>
                    <div className="process-card-content-wrap">
                      <p className="process-card-text">
                        Schedule a free consultation to discuss your objectives.
                      </p>
                      <div className="process-card-number">2</div>
                    </div>
                  </div>
                  <div className="process-card-right-image-wrap">
                    <img
                      className="process-card-image"
                      loading="lazy"
                      sizes="(max-width: 880px) 100vw, 880px"
                      src="https://cdn.prod.website-files.com/68075440b629ae072b955885/6829a1c93a8ec6f18009bf6f_Card%20Image.png"
                      srcSet="
                        https://cdn.prod.website-files.com/68075440b629ae072b955885/6829a1c93a8ec6f18009bf6f_Card%20Image-p-500.png 500w,
                        https://cdn.prod.website-files.com/68075440b629ae072b955885/6829a1c93a8ec6f18009bf6f_Card%20Image-p-800.png 800w,
                        https://cdn.prod.website-files.com/68075440b629ae072b955885/6829a1c93a8ec6f18009bf6f_Card%20Image.png 880w
                      "
                      alt=""
                    />
                  </div>
                </div>
              </div>

              {/* 3 → Crush Your Goals */}
              <div
                className="process-single-card process-single-card-one"
                ref={(el) => (cardsRef.current[2] = el)}
              >
                <div className="process-card-grid-wrap">
                  <div className="process-left-content-wrap one">
                    <div className="process-card-title-wrap">
                      <h3 className="process-card-title">
                        Crush
                        <br />
                        Your Goals
                      </h3>
                    </div>
                    <div className="process-card-content-wrap">
                      <p className="process-card-text">
                        Book your free discovery call to talk about your goals.
                      </p>
                      <div className="process-card-number">3</div>
                    </div>
                  </div>
                  <div className="process-card-right-image-wrap">
                    <img
                      className="process-card-image"
                      loading="lazy"
                      sizes="(max-width: 880px) 100vw, 880px"
                      src="https://cdn.prod.website-files.com/68075440b629ae072b955885/6829a1c91d525eeeea1e9730_Card%20Image-1.png"
                      srcSet="
                        https://cdn.prod.website-files.com/68075440b629ae072b955885/6829a1c91d525eeeea1e9730_Card%20Image-1-p-500.png 500w,
                        https://cdn.prod.website-files.com/68075440b629ae072b955885/6829a1c91d525eeeea1e9730_Card%20Image-1-p-800.png 800w,
                        https://cdn.prod.website-files.com/68075440b629ae072b955885/6829a1c91d525eeeea1e9730_Card%20Image-1.png 880w
                      "
                      alt=""
                    />
                  </div>
                </div>
              </div>
              {/* end cards */}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
