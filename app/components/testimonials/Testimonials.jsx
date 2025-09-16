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
                Authentic experiences from professionals and entrepreneurs
                who’ve transformed their careers and lives.
              </p>
            </div>
          </div>

          <div className="testimonials-content-wrapper">
            {/* Card 1 */}
            <div className="testimonial-single-card testimonial-card-one">
              <div className="testimonial-card-grid-wrap">
                <div className="testimonial-card-image-wrap">
                  <img
                    src="assets/images/homepage/test-1.jpg"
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
                      “TRAINING WITH KINETIQ CHANGED MY LIFE COMPLETELY…”
                    </div>
                    <p className="testimonial-card-text">
                      Working with Stanley gave me the clarity and courage to
                      scale my business beyond what I thought was possible.
                    </p>
                  </div>
                  <div className="testimonial-card-info-wrap">
                    <div className="testimonial-user-name">Richard Lee </div>
                    <div className="testimonial-user-info-text">
                      — Tech Entrepreneur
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
                    src="assets/images/homepage/test-2.jpg"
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
                      I regained confidence in my leadership and doubled my
                      productivity in just three months.
                    </p>
                  </div>
                  <div className="testimonial-card-info-wrap">
                    <div className="testimonial-user-name">Michael Brown</div>
                    <div className="testimonial-user-info-text">
                      — Marketing Director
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
                    src="assets/images/homepage/test-3.jpg"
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
                      Alex’s mentorship completely changed the way I approach
                      challenges — I now lead with focus and impact.
                    </p>
                  </div>
                  <div className="testimonial-card-info-wrap">
                    <div className="testimonial-user-name">David Klein </div>
                    <div className="testimonial-user-info-text">
                      — Small Business Owner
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
