import RevealOnMount from "../shared/RevealOnMount";

// components/hero/Banner.jsx
export default function Banner() {
  return (
    <RevealOnMount>
      <section className="hero">
        <div className="container">
          <div className="hero-wrapper" style={{ opacity: 1 }}>
            <div className="hero-title-wrapper">
              <h1 className="hero-title-one">Darrell</h1>
              <h1 className="hero-title-one-two">Steward</h1>
            </div>

            <div className="hero-content-wrap">
              <div className="hero-subtitle-wrap">
                <h4 className="heading">Build Strength. Own It.</h4>
              </div>
              <div className="hero-text-wrap">
                <p className="hero-text">
                  Transform your body &amp; mindset with expert online coaching.
                  Personalized training, real results, &amp; full support —
                  wherever you are.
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
              src="https://cdn.prod.website-files.com/68075440b629ae072b955885/683d446b03ddc05fa01b91d9_Hero%20Main%20Image.png"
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
