"use client";

import { useEffect, useRef } from "react";
import gsap from "gsap";
import { ScrollTrigger } from "gsap/ScrollTrigger";

gsap.registerPlugin(ScrollTrigger);

export default function AgentsAnimations({
  children,
}: {
  children: React.ReactNode;
}) {
  const containerRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    const ctx = gsap.context(() => {
      // Hero section entrance
      const heroTl = gsap.timeline({
        defaults: { duration: 0.8, ease: "power3.out" },
      });

      heroTl
        .from("[data-anim='hero-badge']", { y: 20, autoAlpha: 0 })
        .from("[data-anim='hero-title']", { y: 40, autoAlpha: 0 }, "<0.1")
        .from("[data-anim='hero-desc']", { y: 30, autoAlpha: 0 }, "<0.15")
        .from("[data-anim='hero-cta']", { y: 20, autoAlpha: 0 }, "<0.15")
        .from(
          "[data-anim='hero-visual']",
          { scale: 0.9, autoAlpha: 0, duration: 1 },
          "<0.1"
        );

      // Section headers — scroll-triggered fade in
      gsap.utils.toArray<HTMLElement>("[data-anim='section-header']").forEach((el) => {
        gsap.from(el, {
          scrollTrigger: {
            trigger: el,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          y: 40,
          autoAlpha: 0,
          duration: 0.7,
          ease: "power2.out",
        });
      });

      // Timeline step cards — staggered entrance
      gsap.utils
        .toArray<HTMLElement>("[data-anim='step-card']")
        .forEach((el, i) => {
          gsap.from(el, {
            scrollTrigger: {
              trigger: el,
              start: "top 88%",
              toggleActions: "play none none none",
            },
            y: 60,
            autoAlpha: 0,
            duration: 0.7,
            delay: i * 0.08,
            ease: "power2.out",
          });
        });

      // Tech stack cards — stagger from bottom
      gsap.utils
        .toArray<HTMLElement>("[data-anim='tech-card']")
        .forEach((el, i) => {
          gsap.from(el, {
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none none",
            },
            y: 50,
            autoAlpha: 0,
            scale: 0.95,
            duration: 0.6,
            delay: i * 0.07,
            ease: "power2.out",
          });
        });

      // API route rows — slide in from left
      gsap.utils
        .toArray<HTMLElement>("[data-anim='api-row']")
        .forEach((el, i) => {
          gsap.from(el, {
            scrollTrigger: {
              trigger: el,
              start: "top 90%",
              toggleActions: "play none none none",
            },
            x: -40,
            autoAlpha: 0,
            duration: 0.5,
            delay: i * 0.06,
            ease: "power2.out",
          });
        });

      // CTA section — scale up
      const ctaEl = document.querySelector("[data-anim='cta-block']");
      if (ctaEl) {
        gsap.from(ctaEl, {
          scrollTrigger: {
            trigger: ctaEl,
            start: "top 85%",
            toggleActions: "play none none none",
          },
          y: 60,
          autoAlpha: 0,
          scale: 0.96,
          duration: 0.8,
          ease: "power2.out",
        });
      }

      // Payment visual — parallax-like subtle float
      const paymentVisual = document.querySelector("[data-anim='payment-visual']");
      if (paymentVisual) {
        gsap.from(paymentVisual, {
          scrollTrigger: {
            trigger: paymentVisual,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          x: -50,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power2.out",
        });
      }

      const paymentContent = document.querySelector("[data-anim='payment-content']");
      if (paymentContent) {
        gsap.from(paymentContent, {
          scrollTrigger: {
            trigger: paymentContent,
            start: "top 90%",
            toggleActions: "play none none none",
          },
          x: 50,
          autoAlpha: 0,
          duration: 0.9,
          ease: "power2.out",
        });
      }

      // Timeline vertical line — draw down
      const timelineLine = document.querySelector("[data-anim='timeline-line']");
      if (timelineLine) {
        gsap.from(timelineLine, {
          scrollTrigger: {
            trigger: timelineLine,
            start: "top 80%",
            toggleActions: "play none none none",
          },
          scaleY: 0,
          transformOrigin: "top center",
          duration: 1.2,
          ease: "power2.out",
        });
      }
    }, containerRef);

    return () => ctx.revert();
  }, []);

  return (
    <div ref={containerRef}>
      {children}
    </div>
  );
}
