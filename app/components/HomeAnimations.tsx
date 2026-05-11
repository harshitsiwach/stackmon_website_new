"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function HomeAnimations({
  children,
}: {
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Section headers
      gsap.utils.toArray<HTMLElement>("[data-anim='section-header']").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
          y: 40, autoAlpha: 0, duration: 0.7, ease: "power2.out",
        });
      });

      // Feature cards — staggered
      gsap.utils.toArray<HTMLElement>("[data-anim='feature-card']").forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 88%", toggleActions: "play none none none" },
          y: 50, autoAlpha: 0, duration: 0.6, delay: i * 0.08, ease: "power2.out",
        });
      });

      // Left/right content blocks
      gsap.utils.toArray<HTMLElement>("[data-anim='slide-left']").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
          x: -50, autoAlpha: 0, duration: 0.8, ease: "power2.out",
        });
      });

      gsap.utils.toArray<HTMLElement>("[data-anim='slide-right']").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 85%", toggleActions: "play none none none" },
          x: 50, autoAlpha: 0, duration: 0.8, ease: "power2.out",
        });
      });

      // Stats cards
      gsap.utils.toArray<HTMLElement>("[data-anim='stat-card']").forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none none" },
          y: 30, autoAlpha: 0, scale: 0.95, duration: 0.5, delay: i * 0.1, ease: "power2.out",
        });
      });

      // CTA block
      const ctaEl = document.querySelector("[data-anim='cta-block']");
      if (ctaEl) {
        gsap.from(ctaEl, {
          scrollTrigger: { trigger: ctaEl, start: "top 85%", toggleActions: "play none none none" },
          y: 60, autoAlpha: 0, scale: 0.96, duration: 0.8, ease: "power2.out",
        });
      }

      // Payment feature items
      gsap.utils.toArray<HTMLElement>("[data-anim='payment-item']").forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 90%", toggleActions: "play none none none" },
          x: 40, autoAlpha: 0, duration: 0.5, delay: i * 0.08, ease: "power2.out",
        });
      });

      // Game feature items
      gsap.utils.toArray<HTMLElement>("[data-anim='game-feature']").forEach((el, i) => {
        gsap.from(el, {
          scrollTrigger: { trigger: el, start: "top 92%", toggleActions: "play none none none" },
          x: -30, autoAlpha: 0, duration: 0.5, delay: i * 0.08, ease: "power2.out",
        });
      });
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return <div ref={containerRef}>{children}</div>;
}
