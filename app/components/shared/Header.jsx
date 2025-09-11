// components/shared/Header.jsx
"use client";

import Image from "next/image";
import Link from "next/link";
import { useEffect, useState } from "react";

export default function Header() {
  const [open, setOpen] = useState(false);

  useEffect(() => {
    const onEsc = (e) => e.key === "Escape" && setOpen(false);
    document.addEventListener("keydown", onEsc);
    return () => document.removeEventListener("keydown", onEsc);
  }, []);

  return (
    <div className="header">
      <div className="nav-container">
        <div className="header-wrapper">
          <div
            data-animation="default"
            data-collapse="all"
            data-duration="300"
            data-easing="ease"
            data-easing2="ease"
            role="banner"
            className="navbar w-nav"
          >
            <div className="nav-wrapper">
              {/* Toggle button (visible at all widths like the original) */}
              <div
                className={`menu-button w-nav-button ${open ? "w--open" : ""}`}
                aria-label="Toggle navigation"
                aria-expanded={open}
                aria-controls="site-nav"
                onClick={() => setOpen((v) => !v)}
              >
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/680cad7f34808eee310f20f2_Menu%20Bar.png"
                  alt=""
                  className="menu-bar-icon"
                />
                <img
                  src="https://cdn.prod.website-files.com/68075440b629ae072b955885/680cad7f27b16308a5233636_Close%20icon.png"
                  alt=""
                  className="menu-colose-icon"
                />
              </div>

              {/* Overlay menu (hidden by default; shows when open) */}
              <nav
                id="site-nav"
                role="navigation"
                className={`nav-menu-wrapper w-nav-menu ${
                  open ? "w--open" : ""
                }`}
                style={{ display: open ? "block" : "none" }}
                aria-hidden={!open}
                onClick={() => setOpen(false)}
              >
                <div className="nav-menu-grid-wrap">
                  <div className="nav-menu-left-wrap">
                    <div className="nav-link-wrap">
                      <Link href="/" className="nav-link w-inline-block">
                        <div className="nav-text">Home</div>
                        <div className="nav-text nav-text-hover">Home</div>
                      </Link>
                      <Link href="/about" className="nav-link w-inline-block">
                        <div className="nav-text">About</div>
                        <div className="nav-text nav-text-hover">About</div>
                      </Link>
                      <Link href="/service" className="nav-link w-inline-block">
                        <div className="nav-text">Service</div>
                        <div className="nav-text nav-text-hover">Service</div>
                      </Link>
                      <Link href="/pricing" className="nav-link w-inline-block">
                        <div className="nav-text">Pricing</div>
                        <div className="nav-text nav-text-hover">Pricing</div>
                      </Link>
                      <Link href="/blog" className="nav-link w-inline-block">
                        <div className="nav-text">Blog</div>
                        <div className="nav-text nav-text-hover">Blog</div>
                      </Link>
                    </div>
                  </div>
                  <div className="nav-menu-right-wrap">
                    <Link href="/contact" className="nav-link w-inline-block">
                      <div className="nav-text">Contact</div>
                      <div className="nav-text nav-text-hover">Contact</div>
                    </Link>
                    <Link
                      href="/template-info/style-guide"
                      className="nav-link w-inline-block"
                    >
                      <div className="nav-text">Style Guide</div>
                      <div className="nav-text nav-text-hover">Style Guide</div>
                    </Link>
                    <Link
                      href="/template-info/license"
                      className="nav-link w-inline-block"
                    >
                      <div className="nav-text">Licenses</div>
                      <div className="nav-text nav-text-hover">Licenses</div>
                    </Link>
                    <Link
                      href="/template-info/changelog"
                      className="nav-link w-inline-block"
                    >
                      <div className="nav-text">Changelog</div>
                      <div className="nav-text nav-text-hover">Changelog</div>
                    </Link>
                  </div>
                </div>
              </nav>
            </div>
          </div>

          {/* Brand + CTA */}
          <Link href="/" className="brand w-nav-brand">
            <Image
              src="/assets/images/logo/text.png"
              alt="KINETIQ"
              width={100}
              height={0}
              style={{ height: "auto" }}
            />
          </Link>
          <Link
            href="/pricing"
            className="secondary-button nav-button w-inline-block"
          >
            <div>Start Your Journey</div>
            <div className="arrow-icon"></div>
          </Link>
        </div>
      </div>
    </div>
  );
}
