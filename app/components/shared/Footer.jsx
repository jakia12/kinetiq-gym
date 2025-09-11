export default function Footer() {
  return (
    <footer className="footer">
      <div className="container">
        <div className="footer-wrapper">
          {/* Top grid: LEFT (links) / MIDDLE (newsletter) / RIGHT (social) */}
          <div className="footer-top-grid-wrap">
            {/* LEFT */}
            <div className="footer-top-left-wrapper">
              <div className="footer-link-wrapper">
                <div className="nav-link-single-wrap">
                  <div className="footer-link-wrap">
                    <a href="/" className="footer-link w-inline-block">
                      <div className="footer-link-text">Home</div>
                      <div className="footer-link-text footer-link-text-hover">
                        Home
                      </div>
                    </a>
                  </div>
                  <div className="footer-link-wrap">
                    <a href="/about" className="footer-link w-inline-block">
                      <div className="footer-link-text">About</div>
                      <div className="footer-link-text footer-link-text-hover">
                        About
                      </div>
                    </a>
                  </div>
                  <div className="footer-link-wrap">
                    <a href="/services" className="footer-link w-inline-block">
                      <div className="footer-link-text">Services</div>
                      <div className="footer-link-text footer-link-text-hover">
                        Services
                      </div>
                    </a>
                  </div>
                  <div className="footer-link-wrap">
                    <a href="/pricing" className="footer-link w-inline-block">
                      <div className="footer-link-text">Pricing</div>
                      <div className="footer-link-text footer-link-text-hover">
                        Pricing
                      </div>
                    </a>
                  </div>
                  <div className="footer-link-wrap">
                    <a href="/blog" className="footer-link w-inline-block">
                      <div className="footer-link-text">Blog</div>
                      <div className="footer-link-text footer-link-text-hover">
                        Blog
                      </div>
                    </a>
                  </div>
                </div>

                <div className="nav-link-single-wrap">
                  <div className="footer-link-wrap">
                    <a href="/contact" className="footer-link w-inline-block">
                      <div className="footer-link-text">Contact</div>
                      <div className="footer-link-text footer-link-text-hover">
                        Contact
                      </div>
                    </a>
                  </div>
                  <div className="footer-link-wrap">
                    <a
                      href="/style-guide"
                      className="footer-link w-inline-block"
                    >
                      <div className="footer-link-text">Style Guide</div>
                      <div className="footer-link-text footer-link-text-hover">
                        Style Guide
                      </div>
                    </a>
                  </div>
                  <div className="footer-link-wrap">
                    <a
                      href="/template-info/license"
                      className="footer-link w-inline-block"
                    >
                      <div className="footer-link-text">Licenses</div>
                      <div className="footer-link-text footer-link-text-hover">
                        Licenses
                      </div>
                    </a>
                  </div>
                  <div className="footer-link-wrap">
                    <a
                      href="/template-info/changelog"
                      className="footer-link w-inline-block"
                    >
                      <div className="footer-link-text">Changelog</div>
                      <div className="footer-link-text footer-link-text-hover">
                        Changelog
                      </div>
                    </a>
                  </div>
                </div>
              </div>
            </div>

            {/* MIDDLE (note the class name spelling) */}
            <div className="footer-top-middel-wrapper">
              <div className="footer-top-middel-content-wrap">
                <div className="sign-up-title-wrap">
                  <div className="sign-up-title">
                    Sign up for fitness updates
                  </div>
                </div>
                <p className="sign-up-info-text">
                  Stay motivated with expert tips, workout plans, and health
                  insights.
                </p>
              </div>

              <div className="email-input-wrap-wrap">
                <p className="subscribe-short-text">
                  We respect your inbox. No Spam just valuable updates.
                </p>
              </div>

              <div className="footer-email-wrapper">
                <div className="footer-from-wrapper w-form">
                  <form
                    id="email-form"
                    name="email-form"
                    method="get"
                    className="email-input-wrap"
                  >
                    <input
                      className="email-input-field w-input"
                      maxLength={256}
                      name="email-2"
                      type="email"
                      placeholder="Enter your email"
                      required
                    />
                    <a
                      href="#"
                      className="email-submit-button w-inline-block"
                      aria-label="Submit email"
                    >
                      <img
                        src="https://cdn.prod.website-files.com/68075440b629ae072b955885/680dcf3a0996393aaff2ace6_arrow.svg"
                        alt=""
                        loading="lazy"
                      />
                    </a>
                  </form>
                </div>
              </div>
            </div>

            {/* RIGHT (social links as a vertical list) */}
            <div className="footer-top-right-wrapper">
              <a
                href="https://www.facebook.com/"
                target="_blank"
                className="social-link w-inline-block"
                rel="noreferrer"
              >
                <div>Facebook</div>
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/680dcf3a0996393aaff2ace6_arrow.svg"
                  alt=""
                  loading="lazy"
                />
              </a>
              <a
                href="https://x.com/?lang=en"
                target="_blank"
                className="social-link w-inline-block"
                rel="noreferrer"
              >
                <div>Twitter</div>
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/680dcf3a0996393aaff2ace6_arrow.svg"
                  alt=""
                  loading="lazy"
                />
              </a>
              <a
                href="https://bd.linkedin.com/"
                target="_blank"
                className="social-link w-inline-block"
                rel="noreferrer"
              >
                <div>Linkedin</div>
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/680dcf3a0996393aaff2ace6_arrow.svg"
                  alt=""
                  loading="lazy"
                />
              </a>
              <a
                href="https://www.instagram.com/"
                target="_blank"
                className="social-link w-inline-block"
                rel="noreferrer"
              >
                <div>Instagram</div>
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/680dcf3a0996393aaff2ace6_arrow.svg"
                  alt=""
                  loading="lazy"
                />
              </a>
            </div>
          </div>

          {/* Bottom grid: LEFT / MIDDLE / RIGHT (IDs matter for placement) */}
          <div className="footer-bottom-grid-wrap">
            <div className="footer-bottom-left-wrapper">
              <div className="info-title">Address</div>
              <div className="address-text">
                Placeholder, London 1230, United Kingdom
              </div>
              <a href="#" className="phone-number">
                (04) 465 2645
              </a>
            </div>

            <div
              id="w-node-_5c2865da-696b-ec22-9823-97c95cecd7f1-5cecd784"
              className="footer-bottom-meddil-wrapper"
            >
              <div className="copyright-text">
                ©<span className="copyright-text-mark">JymMentor</span> 2025.
                All rights reserved.
              </div>
              <div className="design-author">
                Design by{" "}
                <a
                  href="https://designkuthir.com/"
                  target="_blank"
                  className="design-author-link"
                  rel="noreferrer"
                >
                  Designkuthir.
                </a>
              </div>
            </div>

            <div
              id="w-node-_5c2865da-696b-ec22-9823-97c95cecd7fb-5cecd784"
              className="footer-bottom-right-wrapper"
            >
              <a href="/" className="footer-logo-wrap w-inline-block">
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/680dd870d4a3798fc77d7d03_Footer%20Logo.png"
                  alt=""
                  loading="lazy"
                />
              </a>
            </div>
          </div>
        </div>
      </div>
    </footer>
  );
}
