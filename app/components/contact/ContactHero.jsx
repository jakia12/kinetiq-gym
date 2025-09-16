"use client";

import { useEffect, useRef } from "react";

export default function ContactHero() {
  const topRef = useRef(null);

  useEffect(() => {
    // Lightweight reveal to replace Webflow's runtime (no global CSS changes)
    const el = topRef.current;
    if (!el) return;
    el.style.opacity = "1";
    el.style.transform = "translateY(0)";
  }, []);

  return (
    <section className="contact-hero">
      <div className="container">
        <div className="contact-hero-wrapper">
          <img
            src="https://cdn.prod.website-files.com/68075440b629ae072b955885/682318036e4d5549152b1952_Element.png"
            loading="lazy"
            sizes="(max-width: 634px) 100vw, 634px"
            srcSet="https://cdn.prod.website-files.com/68075440b629ae072b955885/682318036e4d5549152b1952_Element-p-500.png 500w, https://cdn.prod.website-files.com/68075440b629ae072b955885/682318036e4d5549152b1952_Element.png 634w"
            alt=""
            className="contact-hero-element"
          />
          {/* OG had style="opacity:0" here; we reveal via JS to match the fade-in */}
          <div ref={topRef} className="contact-hero-top-wrapper">
            <div className="contact-hero-title-wrap">
              <h2 className="contact-hero-title">
                Let’s Talk About Your Goals
                <br />
                <span className="contact-hero-title-mark">
                  And How We’ll Reach Them Together.
                </span>
              </h2>
            </div>
            <div className="contact-hero-text-wrap">
              <p className="contact-hero-text">
                Set up a call to explore your fitness goals, challenges, and how
                personalized coaching can help you thrive—physically and
                mentally.
              </p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
