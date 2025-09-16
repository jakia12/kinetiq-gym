"use client";

import { useEffect, useRef } from "react";

export default function ContactSection() {
  const leftRef = useRef(null);
  const rightRef = useRef(null);

  useEffect(() => {
    // Replace Webflow fade-ins
    [leftRef.current, rightRef.current].forEach((el) => {
      if (!el) return;
      el.style.opacity = "1";
      el.style.transform = "translateY(0)";
    });
  }, []);

  return (
    <section className="contact">
      <div className="container">
        <div className="contact-grid-wrap">
          {/* LEFT */}
          <div ref={leftRef} className="contact-left-wrapper">
            <div className="contact-left-top-wrapper">
              <div className="contact-title-wrap">
                <h3 className="contact-title">
                  Push Past
                  <br />
                  <span className="contact-title-mark"> Boundaries</span>
                </h3>
              </div>
              <div className="contact-text-wrap">
                <p className="contact-text">
                  Step into your power—commit today and take charge of your
                  fitness transformation. 
                </p>
              </div>
            </div>

            <div className="contact-left-bottom-wrapper">
              <div className="contact-subtitle-wrap">
                <div className="contact-subtitle">Contact</div>
              </div>
              <div className="contact-link-wrap">
                <a
                  href="mailto:coach.fitmentor@gmail.com?subject=coach.fitmentor"
                  className="contact-link"
                >
                  team@kinetiq.com
                </a>
                <a
                  href="mailto:coach.fitmentor@gmail.com?subject=coach.fitmentor"
                  className="contact-link"
                >
                  (04) 465 2645
                </a>
              </div>
            </div>
          </div>

          {/* RIGHT (Form + Social links) */}
          <div ref={rightRef} className="contact-right-wrapper">
            <div className="contact-form-wrapper">
              <div className="form-block w-form">
                {/* Keep OG ids/names/placeholders to stay 1:1 with styles */}
                <form
                  id="email-form-2"
                  name="email-form-2"
                  data-name="Email Form 2"
                  method="get"
                  className="form"
                >
                  <div className="field-wrap">
                    <label htmlFor="name" className="field-label">
                      Name
                    </label>
                    <input
                      className="text-field w-input"
                      maxLength={256}
                      name="name"
                      data-name="Name"
                      placeholder="Write your name"
                      type="text"
                      id="name"
                    />
                  </div>

                  <div className="field-wrap">
                    <label htmlFor="Email-4" className="field-label">
                      Email Address
                    </label>
                    <input
                      className="text-field w-input"
                      maxLength={256}
                      name="Email"
                      data-name="Email"
                      placeholder="Write your email"
                      type="email"
                      id="Email-4"
                      required
                    />
                  </div>

                  <div className="field-wrap">
                    <label htmlFor="Phine" className="field-label">
                      Phone
                    </label>
                    <input
                      className="text-field w-input"
                      maxLength={256}
                      name="Phine"
                      data-name="Phine"
                      placeholder="Write your number"
                      type="tel"
                      id="Phine"
                      required
                    />
                  </div>

                  <div className="field-wrap">
                    {/* OG markup labels this “Phone” but it’s the message textarea; we keep ids to match CSS */}
                    <label htmlFor="field" className="field-label">
                      Phone
                    </label>
                    <textarea
                      placeholder="Write your message"
                      maxLength={5000}
                      id="field"
                      name="field"
                      data-name="Field"
                      className="textarea w-input"
                    />
                  </div>

                  <input
                    type="submit"
                    data-wait="Please wait."
                    className="primary-button submit-button w-button"
                    value="Submit Now"
                  />
                </form>

                {/* Webflow success/fail blocks (static for now) */}
                <div className="w-form-done">
                  <div>Thank you! Your submission has been received!</div>
                </div>
                <div className="w-form-fail">
                  <div>
                    Oops! Something went wrong while submitting the form.
                  </div>
                </div>
              </div>
            </div>

            <div className="social-link-wrapper">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                className="social-link contact-item-link w-inline-block"
              >
                <div>Facebook</div>
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/680dcf3a0996393aaff2ace6_arrow.svg"
                  loading="lazy"
                  alt=""
                />
              </a>
              <a
                href="https://x.com/?lang=en"
                target="_blank"
                className="social-link contact-item-link w-inline-block"
              >
                <div>Twitter</div>
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/680dcf3a0996393aaff2ace6_arrow.svg"
                  loading="lazy"
                  alt=""
                />
              </a>
              <a
                href="https://bd.linkedin.com/"
                target="_blank"
                className="social-link contact-item-link w-inline-block"
              >
                <div>LinkedIn</div>
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/680dcf3a0996393aaff2ace6_arrow.svg"
                  loading="lazy"
                  alt=""
                />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                className="social-link contact-item-link w-inline-block"
              >
                <div>Instagram</div>
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/680dcf3a0996393aaff2ace6_arrow.svg"
                  loading="lazy"
                  alt=""
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
