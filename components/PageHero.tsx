import Image from "next/image";
import type { ReactNode } from "react";

export type HeroChip = { label: string; icon: ReactNode };

type Props = {
  titleLead: string;
  titleAccent: string;
  primary: { label: string; href: string };
  secondary: { label: string; href: string };
  art: { src: string; width: number; height: number; variant: "shield" | "round" | "drum"; spin?: boolean };
  chips: [HeroChip, HeroChip, HeroChip, HeroChip];
};

export default function PageHero({ titleLead, titleAccent, primary, secondary, art, chips }: Props) {
  return (
    <section className="fh-hero" aria-labelledby="fh-title">
      <div className="fh-inner">
        <div className="fh-copy">
          <h1 id="fh-title">
            {titleLead}
            <em>{titleAccent}</em>
          </h1>
          <div className="fh-cta">
            <a className="fh-btn fh-btn-fill" href={primary.href}>
              {primary.label} <span aria-hidden="true">→</span>
            </a>
            <a className="fh-btn fh-btn-line" href={secondary.href}>
              {secondary.label}
            </a>
          </div>
        </div>

        <div className="fh-stage" aria-hidden="true">
          <svg className="fh-rings" viewBox="0 0 600 600" fill="none">
            <defs>
              <radialGradient id="fh-glow" cx="50%" cy="50%" r="50%">
                <stop offset="0" stopColor="#c9a14a" stopOpacity=".25" />
                <stop offset="1" stopColor="#c9a14a" stopOpacity="0" />
              </radialGradient>
            </defs>
            <circle cx="300" cy="300" r="290" fill="url(#fh-glow)" />
            <circle cx="300" cy="300" r="270" stroke="#a47e29" strokeOpacity=".35" />
            <circle cx="300" cy="300" r="205" stroke="#a47e29" strokeOpacity=".28" strokeDasharray="2 9" />
            <g className="fh-rot">
              <circle cx="300" cy="300" r="238" stroke="#a47e29" strokeOpacity=".6" strokeDasharray="120 700" strokeWidth="2" />
              <circle cx="300" cy="62" r="5" fill="#c9a14a" />
              <circle cx="538" cy="300" r="3.5" fill="#a47e29" />
              <circle cx="132" cy="468" r="3.5" fill="#a47e29" />
            </g>
          </svg>
          <div className={`fh-art fh-art-${art.variant}`}>
            <Image
              className={art.spin ? "fh-spin" : undefined}
              src={art.src}
              alt=""
              width={art.width}
              height={art.height}
              priority
            />
          </div>
          {chips.map((c, i) => (
            <div key={c.label} className={`fh-chip fh-c${i + 1}`}>
              <i>
                <svg viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2">
                  {c.icon}
                </svg>
              </i>
              {c.label}
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
