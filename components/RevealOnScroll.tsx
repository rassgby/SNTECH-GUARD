"use client";

import { useEffect } from "react";

export default function RevealOnScroll() {
  useEffect(() => {
    // — Observer générique (service-row, stat-item)
    const genericObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const el = entry.target as HTMLElement;
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          }
        });
      },
      { threshold: 0.1 }
    );

    const genericEls = document.querySelectorAll<HTMLElement>(
      ".service-row, .stat-item"
    );
    genericEls.forEach((el, i) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(24px)";
      el.style.transition = `opacity .8s cubic-bezier(.2,.7,.2,1) ${i * 0.05}s, transform .8s cubic-bezier(.2,.7,.2,1) ${i * 0.05}s`;
      genericObserver.observe(el);
    });

    // — Observer staggeré pour la section Approche
    const approachSection = document.getElementById("approche");
    const approachTargets = Array.from(
      approachSection?.querySelectorAll<HTMLElement>(".approach-reveal") ?? []
    );

    approachTargets.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(90px)";
      el.style.transition = "none";
    });

    const approachObserver = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          approachTargets.forEach((el, i) => {
            const delay = i * 0.13;
            el.style.transition = `opacity .9s cubic-bezier(.16,1,.3,1) ${delay}s, transform .9s cubic-bezier(.16,1,.3,1) ${delay}s`;
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          });
          approachObserver.disconnect();
        });
      },
      { threshold: 0.08 }
    );

    if (approachSection) approachObserver.observe(approachSection);

    return () => {
      genericObserver.disconnect();
      approachObserver.disconnect();
    };
  }, []);

  return null;
}
