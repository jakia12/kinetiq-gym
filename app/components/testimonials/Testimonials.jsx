"use client";

export default function Testimonials() {
  return (
    <section className="testimonials">
      <div className="container">
        <div className="testimonials-wrapper">
          <div className="testimonials-top-wrapper">
            <div className="testimonials-title-wrap">
              <h2 className="testimonials-title">
                Real Stories from
                <br />
                <span className="testimonials-title-mark">My Clients</span>
              </h2>
            </div>
            <div className="testimonials-text-wrap">
              <p className="testimonials-text">
                Real success, real results—hear inspiring transformations &amp;
                honest stories straight from my amazing fitness clients.
              </p>
            </div>
          </div>

          <div className="testimonials-content-wrapper">
            {/* Card 1 */}
            <div className="testimonial-single-card testimonial-card-one">
              <div className="testimonial-card-grid-wrap">
                <div className="testimonial-card-image-wrap">
                  <img
                    src="https://cdn.prod.website-files.com/68075440b629ae072b955885/6819e20304f353ae503b9977_Testimonial%20Card%20Image.png"
                    loading="lazy"
                    alt=""
                    className="testimonial-card-image"
                  />
                </div>
                <div className="testimonial-card-content-wrap">
                  <div className="quote-wrap">
                    <img
                      src="https://cdn.prod.website-files.com/68075440b629ae072b955885/6819e47ff45bdda00cfb0ed5_Quote.svg"
                      loading="lazy"
                      alt=""
                    />
                  </div>
                  <div className="testimonial-card-title-wrap">
                    <div className="testimonial-card-title">
                      “TRAINING WITH JimMENTOR CHANGED MY LIFE COMPLETELY…”
                    </div>
                    <p className="testimonial-card-text">
                      I’ve gained confidence, strength, and energy I never
                      thought possible. Every session is motivating and
                      results-driven!
                    </p>
                  </div>
                  <div className="testimonial-card-info-wrap">
                    <div className="testimonial-user-name">Rachel Green</div>
                    <div className="testimonial-user-info-text">
                      Corporate Executive
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 2 */}
            <div className="testimonial-single-card testimonial-card-two">
              <div className="testimonial-card-grid-wrap">
                <div className="testimonial-card-image-wrap">
                  <img
                    src="https://cdn.prod.website-files.com/68075440b629ae072b955885/6819e2031026ac6ecfed2175_Testimonial%20Card%20Image-1.png"
                    loading="lazy"
                    alt=""
                    className="testimonial-card-image"
                  />
                </div>
                <div className="testimonial-card-content-wrap">
                  <div className="quote-wrap">
                    <img
                      src="https://cdn.prod.website-files.com/68075440b629ae072b955885/6819e47ff45bdda00cfb0ed5_Quote.svg"
                      loading="lazy"
                      alt=""
                    />
                  </div>
                  <div className="testimonial-card-title-wrap">
                    <div className="testimonial-card-title">
                      “I NEVER THOUGHT I’D FEEL THIS CONFIDENT IN MY OWN BODY…”
                    </div>
                    <p className="testimonial-card-text">
                      JimMentor reignited my love for movement—I&apos;ve lost
                      weight, gained strength, energy, and unstoppable
                      confidence.
                    </p>
                  </div>
                  <div className="testimonial-card-info-wrap">
                    <div className="testimonial-user-name">James Parker</div>
                    <div className="testimonial-user-info-text">
                      Marketing Consultant
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Card 3 */}
            <div className="testimonial-single-card testimonial-card-four">
              <div className="testimonial-card-grid-wrap">
                <div className="testimonial-card-image-wrap">
                  <img
                    src="https://cdn.prod.website-files.com/68075440b629ae072b955885/6819e2044a65f434882bb620_Testimonial%20Card%20Image-2.png"
                    loading="lazy"
                    alt=""
                    className="testimonial-card-image"
                  />
                </div>
                <div className="testimonial-card-content-wrap">
                  <div className="quote-wrap">
                    <img
                      src="https://cdn.prod.website-files.com/68075440b629ae072b955885/6819e47ff45bdda00cfb0ed5_Quote.svg"
                      loading="lazy"
                      alt=""
                    />
                  </div>
                  <div className="testimonial-card-title-wrap">
                    <div className="testimonial-card-title">
                      “TRAINING WITH JimMENTOR CHANGED THE WAY I SEE FITNESS…”
                    </div>
                    <p className="testimonial-card-text">
                      I felt tired and stuck, but now I&apos;m strong,
                      energized, proud, and committed to my transformation.
                    </p>
                  </div>
                  <div className="testimonial-card-info-wrap">
                    <div className="testimonial-user-name">Tanya Rodriguez</div>
                    <div className="testimonial-user-info-text">
                      Busy Mom &amp; Entrepreneur
                    </div>
                  </div>
                </div>
              </div>
            </div>
            {/* /cards */}
          </div>
        </div>
      </div>
    </section>
  );
}
