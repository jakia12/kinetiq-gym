"use client";
import { useRef, useState, useEffect } from "react";

const faqs = [
  {
    q: "What happens during my first workout?",
    a: "Your first session includes a fitness evaluation, goal setting, and a custom workout plan.",
  },
  {
    q: "How should I prepare for personal training?",
    a: "We begin by reviewing your fitness level and goals to build a personalized training strategy.",
  },
  {
    q: "What’s the ideal weekly training frequency?",
    a: "Training 3–4 times weekly, with proper rest and nutrition, delivers optimal results for most clients.",
  },
];

function Item({ q, a, defaultOpen = false }) {
  const [open, setOpen] = useState(defaultOpen);
  const wrapRef = useRef(null);
  const listRef = useRef(null);

  // Smooth height transition that mirrors Webflow’s dropdown
  useEffect(() => {
    const el = wrapRef.current;
    const content = listRef.current;
    if (!el || !content) return;

    const target = open ? content.scrollHeight : 0;
    el.style.height = `${target}px`;
  }, [open]);

  return (
    <div
      className="faq-single-wrap w-dropdown"
      style={{ backgroundColor: "rgb(30,61,68)" }}
    >
      <div
        className="faq-single-header-wrap w-dropdown-toggle"
        onClick={() => setOpen((s) => !s)}
        role="button"
        aria-expanded={open}
      >
        <div className="faq-single-title">{q}</div>
        <div
          className="faq-arrow-wrap"
          style={{ backgroundColor: "rgb(3,38,45)" }}
        >
          {/* plus/minus bars driven by Webflow classes */}
          <div
            className="pluse-div"
            style={{
              backgroundColor: "rgb(228,235,237)",
              transform: open ? "scaleY(0)" : "scaleY(1)",
              transition: "transform .2s ease",
            }}
          />
          <div
            className="minass-div"
            style={{ opacity: 1, backgroundColor: "rgb(228,235,237)" }}
          />
        </div>
      </div>

      <nav
        ref={wrapRef}
        className="faq-single-details-wrap w-dropdown-list"
        style={{ width: "100%", height: 0, transition: "height .25s ease" }}
      >
        <p ref={listRef} className="faq-single-details">
          {a}
        </p>
      </nav>
    </div>
  );
}

export default function FAQ() {
  return (
    <section className="faqs">
      <div className="container">
        <div className="faqs-wrapper">
          <div className="faq-content-wrapper">
            {/* Left image (keeps original asset + classes) */}
            <div className="faq-left-wrapper">
              <img
                className="faq-section-image"
                loading="lazy"
                sizes="(max-width: 697px) 100vw, 697px"
                src="https://cdn.prod.website-files.com/68075440b629ae072b955885/68206dd50d3ecb2163078bc2_FAQ%20Image.png"
                srcSet="
                  https://cdn.prod.website-files.com/68075440b629ae072b955885/68206dd50d3ecb2163078bc2_FAQ%20Image-p-500.png 500w,
                  https://cdn.prod.website-files.com/68075440b629ae072b955885/68206dd50d3ecb2163078bc2_FAQ%20Image.png 697w
                "
                alt=""
              />
            </div>

            {/* Right content */}
            <div className="faqs-right-wrapper">
              <div className="faqs-right-top-wrapper">
                <div className="faqs-title-wrapper">
                  <h3 className="faq-title">
                    Have Questions?
                    <br />
                    <span className="faq-title-mark">
                      Here Are Your Answers.
                    </span>
                  </h3>
                </div>
                <div className="faq-text-wrap">
                  <p className="faq-text">
                    Find expert guidance on training, coaching, and reaching
                    your fitness goals.
                  </p>
                </div>
              </div>

              <div className="faq-main-contant-wrapper">
                {faqs.map((f, i) => (
                  <Item key={i} q={f.q} a={f.a} defaultOpen={i === 0} />
                ))}
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
