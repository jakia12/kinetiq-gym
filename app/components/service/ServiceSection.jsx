// components/service/ServiceSection.jsx
export default function ServiceSection() {
  return (
    <section className="service">
      <div className="container">
        {/* Title + subtitle (exact export) */}
        <div className="service-top-wrapper" style={{ opacity: 1 }}>
          <div className="service-title-wrap">
            <h2 className="service-title">
              Your Growth Journey
              <br />
              <span className="service-title-mark">Starts Here</span>
            </h2>
          </div>
          <div className="service-text-wrap">
            <p className="service-text">
              Practical coaching and programs designed to sharpen your mindset,
              scale your business, and transform your career — on your terms.
            </p>
          </div>
        </div>

        {/* Cards (mirror Webflow’s structure/classes) */}
        <div className="service-cards-wrapper">
          {/* Card: 1-on-1 Classes */}
          <div className="service-collection-list-wrapper w-dyn-list">
            <div role="list" className="service-card-grid-wrap w-dyn-items">
              <div role="listitem" className="w-dyn-item">
                <a
                  href="/services/1-on-1-classes"
                  className="service-single-card w-inline-block"
                >
                  <div className="service-single-card-content-wrapper">
                    <div className="service-card-image-wrap">
                      <img
                        src="assets/images/homepage/service-1.jpg"
                        loading="lazy"
                        alt=""
                        sizes="100vw"
                        className="service-card-image"
                      />
                    </div>
                    <div className="service-card-content-wrapper">
                      <div className="service-card-content-wrap">
                        <div className="service-card-title-wrap">
                          <h3 className="service-card-tiitle">
                            1-on-1 Classes
                          </h3>
                        </div>
                        <div className="line"></div>
                        <div className="service-card-text-wrap">
                          <p className="service-card-text">
                            Achieve your goals faster with personalized training
                            tailored to your body and lifestyle.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Card: Group Bootcamps */}
          <div className="service-collection-list-wrapper w-dyn-list">
            <div role="list" className="service-card-grid-wrap w-dyn-items">
              <div role="listitem" className="w-dyn-item">
                <a
                  href="/services/group-bootcamps"
                  className="service-single-card w-inline-block"
                >
                  <div className="service-single-card-content-wrapper">
                    <div className="service-card-image-wrap">
                      <img
                        src="assets/images/homepage/service-2.jpg"
                        loading="lazy"
                        alt=""
                        sizes="100vw"
                        className="service-card-image"
                      />
                    </div>
                    <div className="service-card-content-wrapper">
                      <div className="service-card-content-wrap">
                        <div className="service-card-title-wrap">
                          <h3 className="service-card-tiitle">
                            Group Bootcamps
                          </h3>
                        </div>
                        <div className="line"></div>
                        <div className="service-card-text-wrap">
                          <p className="service-card-text">
                            Boost motivation and results with energizing, fun,
                            and effective group bootcamp sessions.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Card: Workout Plans */}
          <div className="service-collection-list-wrapper w-dyn-list">
            <div role="list" className="service-card-grid-wrap w-dyn-items">
              <div role="listitem" className="w-dyn-item">
                <a
                  href="/services/workout-plans"
                  className="service-single-card w-inline-block"
                >
                  <div className="service-single-card-content-wrapper">
                    <div className="service-card-image-wrap">
                      <img
                        src="assets/images/homepage/service-3.jpg"
                        loading="lazy"
                        alt=""
                        sizes="100vw"
                        className="service-card-image"
                      />
                    </div>
                    <div className="service-card-content-wrapper">
                      <div className="service-card-content-wrap">
                        <div className="service-card-title-wrap">
                          <h3 className="service-card-tiitle">Workout Plans</h3>
                        </div>
                        <div className="line"></div>
                        <div className="service-card-text-wrap">
                          <p className="service-card-text">
                            Structured programming that scales with you week by
                            week.
                          </p>
                        </div>
                      </div>
                    </div>
                  </div>
                </a>
              </div>
            </div>
          </div>

          {/* Card: Fitness Assessments */}
          <div className="service-collection-list-wrapper w-dyn-list">
            <div role="list" className="service-card-grid-wrap w-dyn-items">
              <div role="listitem" className="w-dyn-item">
                <a
                  href="/services/fitness-assessments"
                  className="service-single-card w-inline-block"
                >
                  <div className="service-single-card-content-wrapper">
                    <div className="service-card-image-wrap">
                      <img
                        src="assets/images/homepage/service-4.jpg"
                        loading="lazy"
                        alt=""
                        sizes="100vw"
                        
                        className="service-card-image"
                      />
                    </div>
                    <div className="service-card-content-wrapper">
                      <div className="service-card-content-wrap">
                        <div className="service-card-title-wrap">
                          <h3 className="service-card-tiitle">
                            Fitness Assessments
                          </h3>
                        </div>
                        <div className="line"></div>
                        <div className="service-card-text-wrap">
                          <p className="service-card-text">
                            Track progress, define goals, and tailor plans with
                            proper baselines.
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
        {/* service-cards-wrapper */}
      </div>
    </section>
  );
}
