"use client";

import { useEffect } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

// Site-wide motion, per the website_design skill budget:
// 1) one hero entrance timeline, 2) scroll reveals (once, batched),
// 3) chart bars grow once when seen. Content is visible without JS;
// GSAP only enhances. Reduced motion = final states immediately.
export default function Motion() {
  useEffect(() => {
    gsap.registerPlugin(ScrollTrigger);
    const mm = gsap.matchMedia();

    mm.add("(prefers-reduced-motion: no-preference)", () => {
      // Hero entrance: headline block, then the insight panel.
      const hero = gsap.utils.toArray("[data-hero]");
      if (hero.length) {
        gsap.from(hero, {
          y: 26,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power3.out",
          stagger: 0.12,
          clearProps: "transform,opacity,visibility",
        });
      }

      // Scroll reveals, batched so grids stagger together.
      ScrollTrigger.batch("[data-reveal]", {
        start: "top 88%",
        once: true,
        onEnter: (els) =>
          gsap.fromTo(
            els,
            { y: 24, autoAlpha: 0 },
            {
              y: 0,
              autoAlpha: 1,
              duration: 0.65,
              ease: "power3.out",
              stagger: 0.07,
              overwrite: true,
              clearProps: "transform,opacity,visibility",
            }
          ),
      });
      // Elements already in view on load should not stay hidden waiting
      // for a scroll that may never come.
      ScrollTrigger.refresh();

      // Chart bars: scaleX only (transform), exact end width preserved.
      gsap.utils.toArray("[data-bar]").forEach((bar) => {
        gsap.from(bar, {
          scaleX: 0,
          transformOrigin: "left center",
          duration: 0.9,
          ease: "power3.out",
          // Never pre-hide bars: on a fast scroll they must not sit empty
          // waiting for a trigger that already passed.
          immediateRender: false,
          scrollTrigger: { trigger: bar, start: "top 96%", once: true },
        });
      });

      // Stat numbers count up once, ending on the exact value.
      gsap.utils.toArray("[data-count]").forEach((el) => {
        const end = Number(el.dataset.count);
        if (!Number.isFinite(end)) return;
        const obj = { v: 0 };
        gsap.to(obj, {
          v: end,
          duration: 1,
          ease: "power2.out",
          scrollTrigger: { trigger: el, start: "top 92%", once: true },
          onUpdate: () => {
            el.textContent = String(Math.round(obj.v));
          },
          onComplete: () => {
            el.textContent = String(end);
          },
        });
      });
    });

    return () => mm.revert();
  }, []);

  return null;
}
