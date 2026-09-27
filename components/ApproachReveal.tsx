"use client";

import { useEffect } from "react";

export default function ApproachReveal() {
  useEffect(() => {
    const section = document.getElementById("approche");
    if (!section) return;

    const targets = section.querySelectorAll<HTMLElement>(".approach-reveal");

    targets.forEach((el) => {
      el.style.opacity = "0";
      el.style.transition = "none";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          targets.forEach((el, i) => {
            el.style.transition = `opacity 0.8s ease ${i * 0.12}s`;
            el.style.opacity = "1";
          });
          observer.disconnect();
        });
      },
      { threshold: 0.1 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return null;
}
