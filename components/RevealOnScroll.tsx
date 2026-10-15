"use client";

import { useEffect } from "react";

export default function RevealOnScroll() {
  useEffect(() => {
    // Fade-only reveal — no translateY to avoid layout jumps
    const fadeObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = "1";
            fadeObserver.unobserve(el);
          }
        });
      },
      { threshold: 0.08 }
    );

    const genericEls = document.querySelectorAll<HTMLElement>(
      ".service-row, .stat-item"
    );
    genericEls.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transition = `opacity 0.7s ease ${i * 0.06}s`;
      fadeObserver.observe(el);
    });

    // Approach section — fade only, staggered
    const approachSection = document.getElementById("approche");
    const approachTargets = Array.from(
      approachSection?.querySelectorAll<HTMLElement>(".approach-reveal") ?? []
    );

    approachTargets.forEach((el) => {
      el.style.opacity = "0";
      el.style.transition = "none";
    });

    const approachObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          approachTargets.forEach((el, i) => {
            el.style.transition = `opacity 0.8s ease ${i * 0.12}s`;
            el.style.opacity = "1";
          });
          approachObserver.disconnect();
        });
      },
      { threshold: 0.08 }
    );

    if (approachSection) approachObserver.observe(approachSection);

    return () => {
      fadeObserver.disconnect();
      approachObserver.disconnect();
    };
  }, []);

  return null;
}
