export default function Pricing() {
  return (
    <section className="pricing">
      <div className="container">
        <div className="pricing-wrapper">
          {/* Top */}
          <div className="pricing-top-wrapper">
            <div className="pricing-title-wrap">
              <h2 className="pricing-title">
                Find Your Fit
                <br />
                <span className="pricing-title-mark"> Fuel Your Progress.</span>
              </h2>
            </div>
            <div className="pricing-text-wrap">
              <p className="pricing-text">
                Coaching options built around your goals, lifestyle, and budget.
              </p>
            </div>
          </div>

          {/* Cards */}
          <div className="pricing-cards-grid-wrap">
            {/* 1 — 1-On-1 Class */}
            <div className="pricing-single-card">
              <div className="pricing-card-top-wrapper">
                <div className="pricing-card-title-wrap">
                  <div className="pricing-card-title">1-On-1 Coaching</div>
                </div>
                <div className="pricing-card-text-wrap">
                  <p className="pricing-card-text">
                    One-on-one coaching focused on your goals, technique, and
                    fast results.
                  </p>
                </div>
                <div className="pricing-card-button-wrap">
                  <a
                    href="/contact"
                    className="pricing-card-button w-inline-block"
                  >
                    <div>Get Started</div>
                    <div className="info-icon"></div>
                  </a>
                </div>
              </div>

              <div className="pricng-card-price-wrapper">
                <div className="price-text">
                  <span className="price-text-mark">$</span>60
                  <span className="price-text-mark">/ USD</span>
                </div>
              </div>

              <div className="pricing-item-wrapper">
                <div className="pricing-item-title-wrap">
                  <div className="pricing-card-item-title">
                    Features Includes:
                  </div>
                </div>
                <div className="pricing-item-wrap">
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Full-body training with expert guidance
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Custom exercises tailored to your goals
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Measurable results with every session
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Live feedback to improve technique
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">Prep and protect your body</div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Support for faster recovery
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2 — Group Class */}
            <div className="pricing-single-card">
              <div className="pricing-card-top-wrapper">
                <div className="pricing-card-title-wrap">
                  <div className="pricing-card-title">Group Training</div>
                </div>
                <div className="pricing-card-text-wrap">
                  <p className="pricing-card-text">
                    Train with others in a fun, high-energy group that keeps you
                    motivated.
                  </p>
                </div>
                <div className="pricing-card-button-wrap">
                  <a
                    href="/contact"
                    className="pricing-card-button w-inline-block"
                  >
                    <div>Get Started</div>
                    <div className="info-icon"></div>
                  </a>
                </div>
              </div>

              <div className="pricng-card-price-wrapper">
                <div className="price-text">
                  <span className="price-text-mark">$</span>100
                  <span className="price-text-mark">/ USD</span>
                </div>
              </div>

              <div className="pricing-item-wrapper">
                <div className="pricing-item-title-wrap">
                  <div className="pricing-card-item-title">
                    Features Includes:
                  </div>
                </div>
                <div className="pricing-item-wrap">
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Dynamic workouts led by a pro
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Inclusive training for every body
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">Supportive group vibe</div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Balanced full-body workouts
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Post-class recovery guidance
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* 3 — Custom Plan */}
            <div className="pricing-single-card">
              <div className="pricing-card-top-wrapper">
                <div className="pricing-card-title-wrap">
                  <div className="pricing-card-title">Custom Plan</div>
                </div>
                <div className="pricing-card-text-wrap">
                  <p className="pricing-card-text">
                    A flexible 8-week plan built for your goals, schedule, and
                    progress.
                  </p>
                </div>
                <div className="pricing-card-button-wrap">
                  <a
                    href="/contact"
                    className="pricing-card-button w-inline-block"
                  >
                    <div>Get Started</div>
                    <div className="info-icon"></div>
                  </a>
                </div>
              </div>

              <div className="pricng-card-price-wrapper">
                <div className="price-text">
                  <span className="price-text-mark">$</span>400
                  <span className="price-text-mark">/ USD</span>
                </div>
              </div>

              <div className="pricing-item-wrapper">
                <div className="pricing-item-title-wrap">
                  <div className="pricing-card-item-title">
                    Features Includes:
                  </div>
                </div>
                <div className="pricing-item-wrap">
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">Tailored training roadmap</div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Easy access anytime, anywhere
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">Ongoing support and tweaks</div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Lifestyle guidance beyond workouts
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Exclusive tools and resources
                    </div>
                  </div>
                </div>
              </div>
            </div>
          </div>
          {/* /grid */}
        </div>
      </div>
    </section>
  );
}
