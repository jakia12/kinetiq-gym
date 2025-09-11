// main.js
(() => {
  const prefersReduced = window.matchMedia(
    "(prefers-reduced-motion: reduce)"
  ).matches;

  // ---------- Mobile Nav Toggle ----------
  const menuBtn = document.querySelector(".menu-button");
  const navPanel = document.querySelector(".nav-menu-wrapper");

  if (menuBtn && navPanel) {
    // ARIA setup
    menuBtn.setAttribute("aria-controls", "nav-menu-panel");
    navPanel.id = navPanel.id || "nav-menu-panel";
    menuBtn.setAttribute("aria-expanded", "false");
    navPanel.setAttribute("aria-hidden", "true");

    const toggleNav = (force) => {
      const isOpen =
        typeof force === "boolean"
          ? force
          : navPanel.classList.toggle("is-open");
      navPanel.classList.toggle("is-open", isOpen);
      menuBtn.classList.toggle("w--open", isOpen); // plays nice with your CSS
      document.body.classList.toggle("nav-open", isOpen);
      menuBtn.setAttribute("aria-expanded", String(isOpen));
      navPanel.setAttribute("aria-hidden", String(!isOpen));
      if (isOpen)
        navPanel
          .querySelector(
            'a,button,input,select,textarea,[tabindex]:not([tabindex="-1"])'
          )
          ?.focus();
    };

    menuBtn.addEventListener("click", (e) => {
      e.preventDefault();
      toggleNav();
    });

    // Close on ESC and on outside click
    document.addEventListener("keydown", (e) => {
      if (e.key === "Escape") toggleNav(false);
    });
    document.addEventListener("click", (e) => {
      if (!navPanel.contains(e.target) && !menuBtn.contains(e.target))
        toggleNav(false);
    });
  }

  // ---------- Smooth In-Page Scroll ----------
  document.querySelectorAll('a[href^="#"]').forEach((a) => {
    a.addEventListener("click", (e) => {
      const id = a.getAttribute("href").slice(1);
      if (!id) return;
      const target = document.getElementById(id);
      if (!target) return;
      e.preventDefault();
      target.scrollIntoView({
        behavior: prefersReduced ? "auto" : "smooth",
        block: "start",
      });
    });
  });

  // ---------- FAQ Accordion ----------
  // Expected structure: .faq-single-wrap contains .faq-single-header-wrap + .faq-single-details-wrap
  document.querySelectorAll(".faq-single-wrap").forEach((item, idx) => {
    const header = item.querySelector(".faq-single-header-wrap");
    const panel = item.querySelector(".faq-single-details-wrap");
    if (!header || !panel) return;

    const panelId = panel.id || `faq-panel-${idx}`;
    panel.id = panelId;
    header.setAttribute("role", "button");
    header.setAttribute("tabindex", "0");
    header.setAttribute("aria-controls", panelId);
    item.setAttribute("aria-expanded", "false");
    panel.setAttribute("hidden", "");

    const toggle = (force) => {
      const open =
        typeof force === "boolean"
          ? force
          : item.getAttribute("aria-expanded") === "false";
      item.setAttribute("aria-expanded", String(open));
      if (open) panel.removeAttribute("hidden");
      else panel.setAttribute("hidden", "");
    };

    header.addEventListener("click", () => toggle());
    header.addEventListener("keydown", (e) => {
      if (e.key === "Enter" || e.key === " ") {
        e.preventDefault();
        toggle();
      }
    });
  });

  // ---------- Reveal on Scroll ----------
  const revealables = document.querySelectorAll(".reveal-on-scroll");
  if ("IntersectionObserver" in window && revealables.length) {
    const io = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) entry.target.classList.add("is-visible");
          else entry.target.classList.remove("is-visible");
        });
      },
      { threshold: 0.12 }
    );
    revealables.forEach((el) => io.observe(el));
  } else {
    // Fallback
    revealables.forEach((el) => el.classList.add("is-visible"));
  }

  // ---------- Simple Auto-scrolling Carousel (About Hero) ----------
  // Works with your .about-hero-image-carousel-wrapper (horizontal overflow container)
  const carousel = document.querySelector(".about-hero-image-carousel-wrapper");
  if (carousel) {
    let raf,
      last = 0;
    const speed = 0.35; // px per ms (kept gentle)
    const loop = (t) => {
      if (!last) last = t;
      const dt = t - last;
      last = t;
      if (!prefersReduced) carousel.scrollLeft += speed * dt;

      // Loop when reaching end
      if (
        carousel.scrollLeft + carousel.clientWidth >=
        carousel.scrollWidth - 1
      ) {
        carousel.scrollLeft = 0;
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    // Pause on user interaction
    ["mouseenter", "focusin", "touchstart"].forEach((ev) =>
      carousel.addEventListener(ev, () => cancelAnimationFrame(raf))
    );
    ["mouseleave", "focusout", "touchend"].forEach((ev) =>
      carousel.addEventListener(ev, () => {
        last = 0;
        raf = requestAnimationFrame(loop);
      })
    );
  }

  // ---------- Little Performance Wins ----------
  // Add loading="lazy" and decoding="async" to images that aren’t above the fold.
  document.querySelectorAll("img:not([loading])").forEach((img) => {
    img.loading = "lazy";
    img.decoding = "async";
  });
})();
