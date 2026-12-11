"use client";

import { useEffect } from "react";

export function HomeMotion() {
  useEffect(() => {
    let active = true;
    let revert = () => {};
    void Promise.all([import("gsap"), import("gsap/ScrollTrigger")]).then(([{ gsap }, { ScrollTrigger }]) => {
      if (!active) return;
      gsap.registerPlugin(ScrollTrigger);
      const media = gsap.matchMedia();
      media.add("(prefers-reduced-motion: no-preference)", () => {
        const hero = gsap.utils.toArray<HTMLElement>("[data-hero]");
        gsap.from(hero, { autoAlpha: 0, y: 22, duration: 0.85, stagger: 0.1, ease: "power2.out", clearProps: "all" });
        gsap.utils.toArray<HTMLElement>("[data-reveal]").forEach(element => {
          ScrollTrigger.create({ trigger: element, start: "top 88%", once: true, onEnter: () => {
            gsap.fromTo(element, { autoAlpha: 0, y: 24 }, { autoAlpha: 1, y: 0, duration: 0.75, ease: "power2.out", clearProps: "all" });
          } });
        });
      });
      revert = () => media.revert();
    });
    return () => { active = false; revert(); };
  }, []);
  return null;
}
