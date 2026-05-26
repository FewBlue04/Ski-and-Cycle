document.addEventListener("DOMContentLoaded", () => {
  const hasGsap = window.gsap && window.ScrollTrigger;

  if (hasGsap) {
    gsap.registerPlugin(ScrollTrigger);
  }

  const header = document.querySelector(".site-header");
  const nav = document.querySelector(".main-nav");
  const hamburger = document.querySelector(".hamburger");

  // Mobile navigation works with plain JS; GSAP adds the height/opacity easing.
  if (hamburger && nav) {
    hamburger.addEventListener("click", () => {
      const isOpen = hamburger.classList.toggle("is-open");
      hamburger.setAttribute("aria-expanded", String(isOpen));
      nav.classList.toggle("is-open", isOpen);

      if (hasGsap) {
        gsap.to(nav, {
          height: isOpen ? "auto" : 0,
          opacity: isOpen ? 1 : 0,
          duration: 0.34,
          ease: "power2.out",
          onReverseComplete: () => nav.classList.remove("is-open")
        });
      } else {
        nav.style.height = isOpen ? "auto" : "0";
        nav.style.opacity = isOpen ? "1" : "0";
      }
    });
  }

  // Dropdowns animate open on hover/focus-friendly click without hiding links from no-JS users on desktop.
  document.querySelectorAll(".dropdown").forEach((dropdown) => {
    const toggle = dropdown.querySelector(".dropdown-toggle");
    const menu = dropdown.querySelector(".dropdown-menu");
    const items = menu ? menu.querySelectorAll("a") : [];
    if (!toggle || !menu) return;

    const openMenu = () => {
      dropdown.classList.add("is-open");
      toggle.setAttribute("aria-expanded", "true");
      if (hasGsap) {
        gsap.killTweensOf([menu, items]);
        gsap.to(menu, { height: "auto", opacity: 1, pointerEvents: "auto", duration: 0.28, ease: "power2.out" });
        gsap.fromTo(items, { y: 8, opacity: 0 }, { y: 0, opacity: 1, stagger: 0.04, duration: 0.2, ease: "power2.out" });
      } else {
        menu.style.height = "auto";
        menu.style.opacity = "1";
        menu.style.pointerEvents = "auto";
      }
    };

    const closeMenu = () => {
      dropdown.classList.remove("is-open");
      toggle.setAttribute("aria-expanded", "false");
      if (hasGsap) {
        gsap.killTweensOf([menu, items]);
        gsap.to(menu, { height: 0, opacity: 0, pointerEvents: "none", duration: 0.2, ease: "power2.inOut" });
      } else {
        menu.style.height = "0";
        menu.style.opacity = "0";
        menu.style.pointerEvents = "none";
      }
    };

    dropdown.addEventListener("mouseenter", openMenu);
    dropdown.addEventListener("mouseleave", closeMenu);
    toggle.addEventListener("click", (event) => {
      event.preventDefault();
      dropdown.classList.contains("is-open") ? closeMenu() : openMenu();
    });
  });

  if (hasGsap && header) {
    // The sticky header tightens once the page starts moving.
    ScrollTrigger.create({
      start: "top -20",
      onUpdate: (self) => {
        header.classList.toggle("is-scrolled", self.scroll() > 20);
        gsap.to(header.querySelector(".nav-wrap"), {
          paddingTop: self.scroll() > 20 ? 10 : 20,
          paddingBottom: self.scroll() > 20 ? 10 : 20,
          duration: 0.22,
          overwrite: true
        });
        gsap.to(header, {
          backdropFilter: self.scroll() > 20 ? "blur(12px)" : "blur(0px)",
          backgroundColor: self.scroll() > 20 ? "rgba(245,240,232,0.84)" : "rgba(245,240,232,0.94)",
          duration: 0.22,
          overwrite: true
        });
      }
    });
  }

  if (hasGsap) {
    // Home hero load-in and parallax depth scene.
    const heroTimelineItems = document.querySelectorAll(".hero-animate");
    if (heroTimelineItems.length) {
      gsap.timeline({ defaults: { ease: "power3.out" } })
        .from(heroTimelineItems, { y: 28, opacity: 0, duration: 0.85, stagger: 0.12 });
    }

    [
      [".layer-bg", 0.2],
      [".layer-mid", 0.5],
      [".layer-front", 0.8]
    ].forEach(([selector, speed]) => {
      const layer = document.querySelector(selector);
      if (!layer) return;
      gsap.to(layer, {
        yPercent: speed * 24,
        ease: "none",
        scrollTrigger: {
          trigger: ".hero",
          start: "top top",
          end: "bottom top",
          scrub: true
        }
      });
    });

    // Section reveals are one-time plays, with card groups staggered by 0.1s.
    document.querySelectorAll(".reveal-section").forEach((section) => {
      const heading = section.querySelector(".section-heading, h2");
      if (heading) {
        gsap.from(heading, {
          y: 24,
          opacity: 0,
          duration: 0.7,
          ease: "power2.out",
          scrollTrigger: {
            trigger: heading,
            start: "top 85%",
            toggleActions: "play none none none",
            scrub: false
          }
        });
      }

      const cards = section.querySelectorAll(".reveal-card");
      if (cards.length) {
        gsap.from(cards, {
          y: 26,
          opacity: 0,
          duration: 0.58,
          stagger: 0.1,
          ease: "power2.out",
          scrollTrigger: {
            trigger: section,
            start: "top 78%",
            toggleActions: "play none none none",
            scrub: false
          }
        });
      }
    });
  }

  const contactForm = document.querySelector(".contact-form");
  if (contactForm) {
    contactForm.addEventListener("submit", (event) => {
      event.preventDefault();
      const success = document.querySelector(".success-message");
      if (success) {
        success.classList.add("is-visible");
        success.textContent = "Thanks for reaching out. Summit Ski And Cycle will get back to you soon.";
      }
      contactForm.reset();
    });
  }
});
