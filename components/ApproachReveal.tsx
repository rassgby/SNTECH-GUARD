"use client";

import { useEffect } from "react";

export default function ApproachReveal() {
  useEffect(() => {
    const section = document.getElementById("approche");
    if (!section) return;

    const targets = section.querySelectorAll<HTMLElement>(".approach-reveal");

    targets.forEach((el) => {
      el.style.opacity = "0";
      el.style.transform = "translateY(48px)";
    });

    const observer = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (!entry.isIntersecting) return;
          targets.forEach((el, i) => {
            const delay = i * 0.12;
            el.style.transition = `opacity .85s cubic-bezier(.2,.7,.2,1) ${delay}s, transform .85s cubic-bezier(.2,.7,.2,1) ${delay}s`;
            el.style.opacity = "1";
            el.style.transform = "translateY(0)";
          });
          observer.disconnect();
        });
      },
      { threshold: 0.12 }
    );

    observer.observe(section);
    return () => observer.disconnect();
  }, []);

  return null;
}
