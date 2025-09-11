"use client";

export default function WhyUs() {
  return (
    <section className="why-us">
      <div className="container">
        <div className="why-us-wrapper">
          <div className="why-us-title-wrap">
            <h2 className="why-us-title">
              4 Reasons to Work
              <br />
              <span className="why-us-title-mark">With Me</span>
            </h2>
          </div>

          <div className="why-us-content-grid-wrap">
            {/* Left column */}
            <div
              id="w-node-_789fdc29-1cfa-1b6e-7320-ee4d0cf1f422-2b955892"
              className="why-us-left-wrapper"
            >
              <div className="why-us-item-wrap">
                <h4 className="why-us-item-title-right">1-ON-1 TRAINING</h4>
                <p className="why-us-item-text-right">
                  Fuel your body with meal planning, macros, and healthy habits.
                </p>
              </div>

              <div className="why-us-item-wrap">
                <h4 className="why-us-item-title-right">CERTIFIED TRAINER</h4>
                <p className="why-us-item-text-right">
                  Power your performance with smart meal planning, wellness
                  routines.
                </p>
              </div>
            </div>

            {/* Center (image + arrows) */}
            <div
              id="w-node-_7dab7f72-f238-e1a2-dc2b-aabd2c535bf7-2b955892"
              className="why-is-medial-wrapper"
            >
              <div className="why-us-image-wrap">
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/681765c206e3ce73107570c5_Line%20Arrow-1.png"
                  loading="lazy"
                  alt=""
                  className="line-arrow-one"
                />
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/681765c206e3ce73107570c5_Line%20Arrow-1.png"
                  loading="lazy"
                  alt=""
                  className="line-arrow-three"
                />
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/681765bf97d1a7046e5b157d_Line%20Arrow.png"
                  loading="lazy"
                  alt=""
                  className="line-arrow-two"
                />
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/681765bf97d1a7046e5b157d_Line%20Arrow.png"
                  loading="lazy"
                  alt=""
                  className="line-arrow-four"
                />
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/6817594199749f33dec548e4_Why%20Us%20Image.png"
                  loading="lazy"
                  sizes="(max-width: 520px) 100vw, 520px"
                  alt=""
                  className="why-us-image"
                />
              </div>
            </div>

            {/* Right column */}
            <div
              id="w-node-_4257418b-d63f-c89d-5ea5-c67f0a12ad8a-2b955892"
              className="why-us-right-wrapper"
            >
              <div className="why-us-item-wrap">
                <h4 className="why-us-item-title-right why-us-item-title-left">
                  NUTRITION &amp; DIET
                </h4>
                <p className="why-us-item-text-right why-us-item-text-left">
                  Nourish your body meal plans, macros, sustainable healthy
                  habits.
                </p>
              </div>

              <div className="why-us-item-wrap">
                <h4 className="why-us-item-title-right why-us-item-title-left">
                  SUPPORTED
                </h4>
                <p className="why-us-item-text-right why-us-item-text-left">
                  You’re never alone—I&apos;ll guide, support, and motivate you
                  always.
                </p>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
