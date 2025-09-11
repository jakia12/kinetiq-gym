export default function Pricing() {
  return (
    <section className="pricing">
      <div className="container">
        <div className="pricing-wrapper">
          {/* Top */}
          <div className="pricing-top-wrapper">
            <div className="pricing-title-wrap">
              <h2 className="pricing-title">
                Pick Your
                <br />
                <span className="pricing-title-mark">Perfect Package</span>
              </h2>
            </div>
            <div className="pricing-text-wrap">
              <p className="pricing-text">
                Choose the ideal package that suits your fitness goals, budget,
                and training preferences for success.
              </p>
            </div>
          </div>

          {/* Cards */}
          <div className="pricing-cards-grid-wrap">
            {/* 1 — 1-On-1 Class */}
            <div className="pricing-single-card">
              <div className="pricing-card-top-wrapper">
                <div className="pricing-card-title-wrap">
                  <div className="pricing-card-title">1-On-1 Class</div>
                </div>
                <div className="pricing-card-text-wrap">
                  <p className="pricing-card-text">
                    A private, goal-oriented session offering personalized
                    guidance, form correction, and accelerated fitness results.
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
                    <div className="price-item">Holistic coaching approach</div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">Personalized workouts</div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Data-based progress tracking
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">Real-time form correction</div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Warm-up &amp; mobility guidance
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">Recovery tips post-session</div>
                  </div>
                </div>
              </div>
            </div>

            {/* 2 — Group Class */}
            <div className="pricing-single-card">
              <div className="pricing-card-top-wrapper">
                <div className="pricing-card-title-wrap">
                  <div className="pricing-card-title">Group Class</div>
                </div>
                <div className="pricing-card-text-wrap">
                  <p className="pricing-card-text">
                    Boost energy and accountability in a small group designed to
                    challenge, motivate, and grow together.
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
                      High-energy, coach-led sessions
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Exercises for all fitness levels
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Team motivation &amp; fun atmosphere
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Core, strength &amp; cardio focused
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">Recovery tips post-session</div>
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
                    Train on your schedule with a custom 8-week plan tailored to
                    your body, lifestyle, goals, and progress tracking.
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
                    <div className="price-item">
                      Fully personalized 8-week plan
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">Delivered via mobile app</div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Weekly check-ins &amp; adjustments
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Nutrition tips &amp; habit-building tools
                    </div>
                  </div>
                  <div className="pricing-single-item">
                    <div className="dot"></div>
                    <div className="price-item">
                      Access to private client portal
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
