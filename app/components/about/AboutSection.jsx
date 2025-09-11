// components/about/AboutSection.jsx
export default function AboutSection() {
  return (
    <section className="about" >
      <div className="about-container">
        <div className="about-wrapper" style={{ opacity: 1 }}>
          <div className="about-content-grid-wrap">
            <div className="about-left-wrapper">
              <div className="about-title-wrap">
                <h3 className="about-title">
                  Hi, I’m{" "}
                  <span className="about-title-mark">Darrell Steward</span> —
                  <br />
                  trainer, coach, no-BS transformation expert. I help driven
                  people take back their strength, energy, and focus.
                </h3>
              </div>

              {/* Stats */}
              <div className="about-item-wrapper">
                {/* Client Satisfaction */}
                <div className="about-single-item about-single-item-one">
                  <div className="review-counter-single-item">
                    <div className="counter-overflow-heddin">
                      <div className="review-counter-wrapper">
                        <div className="review-counter-inner">
                          <div className="review-counter-number">
                            <div className="review-counter-number-wrap one">
                              {Array.from({ length: 10 }).map((_, i) => (
                                <div
                                  key={`cs-9-${i}`}
                                  className="review-count-number"
                                >
                                  9
                                </div>
                              ))}
                            </div>
                            <div className="review-counter-number-wrap two">
                              {Array.from({ length: 10 }).map((_, i) => (
                                <div
                                  key={`cs-8-${i}`}
                                  className="review-count-number"
                                >
                                  8
                                </div>
                              ))}
                            </div>
                            <div className="review-count-number">%</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="about-item-name-wrap">
                      <div className="about-item-name">Client Satisfaction</div>
                    </div>
                  </div>
                </div>

                {/* Years of Experience */}
                <div className="about-single-item about-single-item-two">
                  <div className="review-counter-single-item">
                    <div className="counter-overflow-heddin">
                      <div className="review-counter-wrapper">
                        <div className="review-counter-inner">
                          <div className="review-counter-number">
                            <div className="review-counter-number-wrap one">
                              {Array.from({ length: 10 }).map((_, i) => (
                                <div
                                  key={`yoe-1-${i}`}
                                  className="review-count-number"
                                >
                                  1
                                </div>
                              ))}
                            </div>
                            <div className="review-counter-number-wrap two">
                              {Array.from({ length: 10 }).map((_, i) => (
                                <div
                                  key={`yoe-0-${i}`}
                                  className="review-count-number"
                                >
                                  0
                                </div>
                              ))}
                            </div>
                            <div className="review-count-number">+</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="about-item-name-wrap">
                      <div className="about-item-name">Years of Experience</div>
                    </div>
                  </div>
                </div>

                {/* People Trained */}
                <div className="about-single-item about-single-item-three">
                  <div className="review-counter-single-item">
                    <div className="counter-overflow-heddin">
                      <div className="review-counter-wrapper">
                        <div className="review-counter-inner">
                          <div className="review-counter-number">
                            <div className="review-counter-number-wrap one">
                              {Array.from({ length: 10 }).map((_, i) => (
                                <div
                                  key={`pt-1-${i}`}
                                  className="review-count-number"
                                >
                                  1
                                </div>
                              ))}
                            </div>
                            <div className="review-counter-number-wrap two">
                              {Array.from({ length: 10 }).map((_, i) => (
                                <div
                                  key={`pt-7-${i}`}
                                  className="review-count-number"
                                >
                                  7
                                </div>
                              ))}
                            </div>
                            <div className="review-count-number">k</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="about-item-name-wrap">
                      <div className="about-item-name">People Trained</div>
                    </div>
                  </div>
                </div>

                {/* Personalized Plans */}
                <div className="about-single-item about-single-item-four">
                  <div className="review-counter-single-item">
                    <div className="counter-overflow-heddin">
                      <div className="review-counter-wrapper">
                        <div className="review-counter-inner">
                          <div className="review-counter-number">
                            <div className="review-counter-number-wrap one">
                              {Array.from({ length: 10 }).map((_, i) => (
                                <div
                                  key={`pp-9-${i}`}
                                  className="review-count-number"
                                >
                                  9
                                </div>
                              ))}
                            </div>
                            <div className="review-counter-number-wrap two">
                              {Array.from({ length: 10 }).map((_, i) => (
                                <div
                                  key={`pp-0-${i}`}
                                  className="review-count-number"
                                >
                                  0
                                </div>
                              ))}
                            </div>
                            <div className="review-count-number">%</div>
                          </div>
                        </div>
                      </div>
                    </div>
                    <div className="about-item-name-wrap">
                      <div className="about-item-name">Personalized Plans</div>
                    </div>
                  </div>
                </div>
              </div>
            </div>

            {/* Right image */}
            <div className="about-right-wrapper">
              <div className="about-image-wrap">
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/68109209f20de5022ed34039_About%20Image%20Wrapper.png"
                  sizes="(max-width: 840px) 100vw, 840px"
                  alt=""
                  className="about-image"
                />
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
