import RevealOnMount from "../shared/RevealOnMount";

// components/hero/Banner.jsx
export default function Banner() {
  return (
    <RevealOnMount>
      <section className="hero">
        <div className="container">
          <div className="hero-wrapper" style={{ opacity: 1 }}>
            <div className="hero-title-wrapper">
              <h1 className="hero-title-one">Stanley </h1>
              <h1 className="hero-title-one-two">Whitton</h1>
            </div>

            <div className="hero-content-wrap">
              <div className="hero-subtitle-wrap">
                <h4 className="heading">Unlock Your Potential.</h4>
              </div>
              <div className="hero-text-wrap">
                <p className="hero-text">
                  Empowering entrepreneurs and professionals to build
                  confidence, clarity, and unstoppable momentum in business and
                  life.
                </p>
              </div>
              <div className="hero-button-wrap">
                <a href="/pricing" className="primary-button w-inline-block">
                  <div>Start Your Journey</div>
                  <div className="arrow-icon"></div>
                </a>
              </div>
            </div>

            <img
              src="assets/images/homepage/hero.png"
              sizes="(max-width: 584px) 100vw, 584px"
              alt=""
              className="hero-main-image"
            />

            {/* <div className="hero-caption">
            <div>Fitness Trainer</div>
          </div> */}
          </div>
        </div>
      </section>
    </RevealOnMount>
  );
}
