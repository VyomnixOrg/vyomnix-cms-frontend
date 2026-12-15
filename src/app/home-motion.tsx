"use client";

import { useEffect } from "react";

export function HomeMotion() {
  useEffect(() => {
    let active = true;
    let revert = () => {};
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (!active) return;
      const page = document.querySelector<HTMLElement>("[data-home]");
      if (!page) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      const context = gsap.context(() => {
        media.add("(prefers-reduced-motion: no-preference)", () => {
          gsap.timeline({ defaults: { ease: "power3.out" } })
            .from("[data-hero]", { autoAlpha: 0, y: 30, duration: 1, stagger: 0.1, clearProps: "all" });

          gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(element => {
            ScrollTrigger.create({ trigger: element, start: "top 87%", once: true, onEnter: () => {
              gsap.fromTo(element, { autoAlpha: 0, y: 28 }, { autoAlpha: 1, y: 0, duration: 0.8, ease: "power3.out", clearProps: "all" });
            } });
          });

        });
        media.add("(min-width: 901px) and (prefers-reduced-motion: no-preference)", () => {
          gsap.utils.toArray<HTMLElement>("[data-parallax]").forEach(element => {
            gsap.fromTo(element, { yPercent: -5 }, { yPercent: 5, ease: "none", scrollTrigger: { trigger: element.parentElement, start: "top bottom", end: "bottom top", scrub: true, invalidateOnRefresh: true } });
          });
          gsap.to("[data-float]", { y: -9, duration: 3.5, ease: "sine.inOut", repeat: -1, yoyo: true });
        });
      });
      revert = () => { media.revert(); context.revert(); };
    });
    return () => { active = false; revert(); };
  }, []);
  return null;
}
