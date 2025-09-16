"use client";
import { useEffect, useRef } from "react";

export default function ServiceHero() {
  const topRef = useRef(null);
  const gridRef = useRef(null);

  useEffect(() => {
    const els = [topRef.current, gridRef.current].filter(Boolean);
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((e) => {
          if (e.isIntersecting) e.target.classList.add("reveal-in");
        });
      },
      { threshold: 0.2 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);

  return (
    <section id="Ser" className="service-hero">
      <div className="container">
        <div className="service-hero-wrapper">
          <img
            src="https://cdn.prod.website-files.com/68075440b629ae072b955885/682318036e4d5549152b1952_Element.png"
            loading="lazy"
            sizes="(max-width: 634px) 100vw, 634px"
            srcSet="https://cdn.prod.website-files.com/68075440b629ae072b955885/682318036e4d5549152b1952_Element-p-500.png 500w, https://cdn.prod.website-files.com/68075440b629ae072b955885/682318036e4d5549152b1952_Element.png 634w"
            alt=""
            className="service-hero-element"
          />

          {/* removed style={{ opacity: 0 }} */}
          <div className="service-hero-top-wrapper" ref={topRef}>
            <div className="service-hero-title-wrap">
              <h2 className="service-hero-title">
                Begin your path to
                <br />
                <span className="service-hero-title-mark">Strength today</span>
              </h2>
            </div>
            <div className="service-hero-text-wrap">
              <p className="service-hero-text">
                Tailored training plans that align with your lifestyle and
                goals—making consistency feel effortless.
              </p>
            </div>
          </div>

          {/* removed style={{ opacity: 0 }} */}
          <div className="service-cards-grid-wrap" ref={gridRef}>
            {/* Card 1 */}
            <div className="service-card-item">
              <div className="service-collection-list-wrapper w-dyn-list">
                <div role="list" className="service-card-grid-wrap w-dyn-items">
                  <div role="listitem" className="w-dyn-item">
                    <a
                      href="/services/fitness-assessments"
                      className="service-card w-inline-block"
                    >
                      <div className="service-single-card-content-wrapper">
                        <div className="service-card-image-wrap">
                          <img
                            src="https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6822b5304e7893c78ebfbdec_Card%20Image.png"
                            loading="lazy"
                            alt=""
                            sizes="100vw"
                            srcSet="
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6822b5304e7893c78ebfbdec_Card%20Image-p-500.png 500w,
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6822b5304e7893c78ebfbdec_Card%20Image-p-800.png 800w,
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6822b5304e7893c78ebfbdec_Card%20Image-p-1080.png 1080w,
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6822b5304e7893c78ebfbdec_Card%20Image.png 1320w
                            "
                            className="service-card-image"
                          />
                        </div>
                        <div className="service-card-content-two-wrapper">
                          <div className="service-card-content-wrap">
                            <div className="service-card-two-title-wrap">
                              <h3 className="service-card-tiitle">
                                Wellness Check-In
                              </h3>
                            </div>
                            <div className="line-two"></div>
                            <div className="service-card-two-text-wrap">
                              <p className="service-card-text">
                                Comprehensive evaluations to monitor progress,
                                set goals, and design personalized training
                                plans that fit your unique needs.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="service-card-item">
              <div className="service-collection-list-wrapper w-dyn-list">
                <div role="list" className="service-card-grid-wrap w-dyn-items">
                  <div role="listitem" className="w-dyn-item">
                    <a
                      href="/services/workout-plans"
                      className="service-card w-inline-block"
                    >
                      <div className="service-single-card-content-wrapper">
                        <div className="service-card-image-wrap">
                          <img
                            src="https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6822b56d6f11cfb9e56b390d_Card%20Image-2.png"
                            loading="lazy"
                            alt=""
                            sizes="100vw"
                            srcSet="
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6822b56d6f11cfb9e56b390d_Card%20Image-2-p-500.png 500w,
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6822b56d6f11cfb9e56b390d_Card%20Image-2-p-800.png 800w,
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6822b56d6f11cfb9e56b390d_Card%20Image-2-p-1080.png 1080w,
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6822b56d6f11cfb9e56b390d_Card%20Image-2.png 1296w
                            "
                            className="service-card-image"
                          />
                        </div>
                        <div className="service-card-content-two-wrapper">
                          <div className="service-card-content-wrap">
                            <div className="service-card-two-title-wrap">
                              <h3 className="service-card-tiitle">
                                Fitness Blueprints
                              </h3>
                            </div>
                            <div className="line-two"></div>
                            <div className="service-card-two-text-wrap">
                              <p className="service-card-text">
                                In-depth assessments to track progress, clarify
                                goals, and create custom training plans built
                                around your needs.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="service-card-item">
              <div className="service-collection-list-wrapper w-dyn-list">
                <div role="list" className="service-card-grid-wrap w-dyn-items">
                  <div role="listitem" className="w-dyn-item">
                    <a
                      href="/services/1-on-1-classes"
                      className="service-card w-inline-block"
                    >
                      <div className="service-single-card-content-wrapper">
                        <div className="service-card-image-wrap">
                          <img
                            src="https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6811a60a9314ceec63b5e75c_Service%20Card%20Image%2004.png"
                            loading="lazy"
                            alt=""
                            sizes="100vw"
                            srcSet="
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6811a60a9314ceec63b5e75c_Service%20Card%20Image%2004-p-500.png 500w,
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6811a60a9314ceec63b5e75c_Service%20Card%20Image%2004-p-800.png 800w,
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6811a60a9314ceec63b5e75c_Service%20Card%20Image%2004-p-1080.png 1080w,
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6811a60a9314ceec63b5e75c_Service%20Card%20Image%2004.png 1296w
                            "
                            className="service-card-image"
                          />
                        </div>
                        <div className="service-card-content-two-wrapper">
                          <div className="service-card-content-wrap">
                            <div className="service-card-two-title-wrap">
                              <h3 className="service-card-tiitle">
                                Tailored Fitness Sessions
                              </h3>
                            </div>
                            <div className="line-two"></div>
                            <div className="service-card-two-text-wrap">
                              <p className="service-card-text">
                                Reach your goals with custom training built
                                around your body, lifestyle, and pace.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 4 */}
            <div className="service-card-item">
              <div className="service-collection-list-wrapper w-dyn-list">
                <div role="list" className="service-card-grid-wrap w-dyn-items">
                  <div role="listitem" className="w-dyn-item">
                    <a
                      href="/services/group-bootcamps"
                      className="service-card w-inline-block"
                    >
                      <div className="service-single-card-content-wrapper">
                        <div className="service-card-image-wrap">
                          <img
                            src="https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6811bd5ad84a14f94c0c6c27_Service%20Card%20Image%2003.png"
                            loading="lazy"
                            alt=""
                            sizes="100vw"
                            srcSet="
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6811bd5ad84a14f94c0c6c27_Service%20Card%20Image%2003-p-500.png 500w,
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6811bd5ad84a14f94c0c6c27_Service%20Card%20Image%2003-p-800.png 800w,
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6811bd5ad84a14f94c0c6c27_Service%20Card%20Image%2003-p-1080.png 1080w,
                              https://cdn.prod.website-files.com/6811a5c5c9585f180e902a76/6811bd5ad84a14f94c0c6c27_Service%20Card%20Image%2003.png 1296w
                            "
                            className="service-card-image"
                          />
                        </div>
                        <div className="service-card-content-two-wrapper">
                          <div className="service-card-content-wrap">
                            <div className="service-card-two-title-wrap">
                              <h3 className="service-card-tiitle">
                                Squad Sweat Sessions
                              </h3>
                            </div>
                            <div className="line-two"></div>
                            <div className="service-card-two-text-wrap">
                              <p className="service-card-text">
                                Ignite progress and stay inspired with dynamic,
                                high-impact group training designed to challenge.
                              </p>
                            </div>
                          </div>
                        </div>
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* /service-cards-grid-wrap */}
        </div>
      </div>
    </section>
  );
}
