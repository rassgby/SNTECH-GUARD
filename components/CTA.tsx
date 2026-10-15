"use client";

import { useState } from "react";

const CONTACTS = [
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <rect x="2" y="4" width="20" height="16" rx="2"/>
        <path d="m22 7-8.97 5.7a1.94 1.94 0 0 1-2.06 0L2 7"/>
      </svg>
    ),
    label: "Email",
    value: "contactservice@sntechguardcom.com",
    href: "mailto:contactservice@sntechguardcom.com",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M22 16.92v3a2 2 0 0 1-2.18 2 19.79 19.79 0 0 1-8.63-3.07A19.5 19.5 0 0 1 4.15 12 19.79 19.79 0 0 1 1.07 3.32 2 2 0 0 1 3.09 1h3a2 2 0 0 1 2 1.72c.127.96.361 1.903.7 2.81a2 2 0 0 1-.45 2.11L7.09 8.91a16 16 0 0 0 6 6l1.27-1.27a2 2 0 0 1 2.11-.45c.907.339 1.85.573 2.81.7A2 2 0 0 1 21 16a2 2 0 0 1 1 .92z"/>
      </svg>
    ),
    label: "Téléphone",
    value: "+221 77 162 88 08",
    href: "tel:+221771628808",
  },
  {
    icon: (
      <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
        <path d="M20 10c0 6-8 12-8 12s-8-6-8-12a8 8 0 0 1 16 0Z"/>
        <circle cx="12" cy="10" r="3"/>
      </svg>
    ),
    label: "Adresse",
    value: "Ave George Pompidou 54, Dakar",
    href: "https://maps.google.com/?q=Avenue+George+Pompidou+54+Dakar",
  },
];

const SOCIALS = [
  { label: "LinkedIn", href: "#" },
  { label: "X", href: "#" },
  { label: "YouTube", href: "#" },
];

export default function CTA() {
  const [copied, setCopied] = useState(false);
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");

  function copyEmail() {
    navigator.clipboard.writeText("contactservice@sntechguardcom.com");
    setCopied(true);
    setTimeout(() => setCopied(false), 2000);
  }

  async function submitContact(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setStatus("sending");
    try {
      const res = await fetch("/api/contact", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify(Object.fromEntries(f.entries())),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
    } catch {
      setStatus("error");
    }
  }

  return (
    <section className="contact-section" id="contact">
      <div className="contact-inner">

        {/* En-tête */}
        <div className="contact-header">
          <span className="contact-tag">Contact</span>
          <h2 className="contact-title">
            Parlons de votre <span className="contact-title-em">projet.</span>
          </h2>
          <p className="contact-sub">
            Audit · Formation · Accompagnement
          </p>
        </div>

        {/* E-CARD */}
        <div className="ecard-wrap">
          <div className="ecard">

            {/* Recto */}
            <div className="ecard-recto">

              {/* Ornement SVG de fond */}
              <div className="ecard-bg-ornament" aria-hidden="true">
                <svg viewBox="0 0 400 300" fill="none" xmlns="http://www.w3.org/2000/svg">
                  <circle cx="340" cy="-20" r="180" stroke="rgba(201,161,74,0.12)" strokeWidth="1"/>
                  <circle cx="340" cy="-20" r="130" stroke="rgba(201,161,74,0.08)" strokeWidth="1"/>
                  <circle cx="340" cy="-20" r="80"  stroke="rgba(201,161,74,0.06)" strokeWidth="1"/>
                  <path d="M0 260 Q200 200 400 260" stroke="rgba(201,161,74,0.1)" strokeWidth="1" fill="none"/>
                </svg>
              </div>

              {/* Logo + identité */}
              <div className="ecard-identity">
                <div className="ecard-logo-mark">
                  <svg width="32" height="32" viewBox="0 0 32 32" fill="none">
                    <path d="M16 3 L28 9 L28 23 L16 29 L4 23 L4 9 Z" stroke="var(--gold)" strokeWidth="1.2" fill="none"/>
                    <path d="M16 8 L23 12 L23 20 L16 24 L9 20 L9 12 Z" stroke="var(--gold)" strokeWidth="0.8" fill="none" opacity="0.5"/>
                    <circle cx="16" cy="16" r="3" fill="var(--gold)" opacity="0.8"/>
                  </svg>
                </div>
                <div>
                  <div className="ecard-company">SNTECH GUARD</div>
                  <div className="ecard-tagline">Cybersécurité · Dakar, Sénégal</div>
                </div>
              </div>

              {/* Divider or */}
              <div className="ecard-divider"/>

              {/* Contacts */}
              <ul className="ecard-contacts">
                {CONTACTS.map((c) => (
                  <li key={c.label}>
                    <a
                      href={c.href}
                      className="ecard-contact-row"
                      target={c.href.startsWith("http") ? "_blank" : undefined}
                      rel="noopener noreferrer"
                    >
                      <span className="ecard-contact-icon">{c.icon}</span>
                      <span className="ecard-contact-info">
                        <span className="ecard-contact-label">{c.label}</span>
                        <span className="ecard-contact-value">{c.value}</span>
                      </span>
                      <span className="ecard-contact-arrow">↗</span>
                    </a>
                  </li>
                ))}
              </ul>

              {/* Footer : réseaux + copier email */}
              <div className="ecard-footer">
                <div className="ecard-socials">
                  {SOCIALS.map((s) => (
                    <a key={s.label} href={s.href} className="ecard-social-btn">{s.label}</a>
                  ))}
                </div>
                <button className="ecard-copy-btn" onClick={copyEmail} type="button">
                  {copied ? "✓ Copié !" : "Copier l'email"}
                </button>
              </div>

            </div>

            {/* Formulaire */}
            <div className="ecard-form-panel">
              <div className="ecard-form-kicker">Écrivez-nous</div>
              <h3 className="ecard-form-title">Envoyez-nous un message</h3>
              <form className="cf-form" onSubmit={submitContact}>
                <div className="cf-row">
                  <label className="cf-field">
                    <span>Nom complet *</span>
                    <input name="nom" type="text" required maxLength={120} autoComplete="name" placeholder="Votre nom" />
                  </label>
                  <label className="cf-field">
                    <span>Email *</span>
                    <input name="email" type="email" required maxLength={160} autoComplete="email" placeholder="vous@entreprise.com" />
                  </label>
                </div>
                <div className="cf-row">
                  <label className="cf-field">
                    <span>Téléphone</span>
                    <input name="telephone" type="tel" maxLength={40} autoComplete="tel" placeholder="+221 …" />
                  </label>
                  <label className="cf-field">
                    <span>Objet</span>
                    <select name="objet" defaultValue="Audit de sécurité">
                      <option>Audit de sécurité</option>
                      <option>Formation</option>
                      <option>Accompagnement</option>
                      <option>Autre</option>
                    </select>
                  </label>
                </div>
                <label className="cf-field">
                  <span>Message *</span>
                  <textarea name="message" required maxLength={4000} rows={5} placeholder="Décrivez votre besoin…" />
                </label>
                <input name="website" type="text" tabIndex={-1} autoComplete="off" aria-hidden="true" className="cf-hp" />
                <button className="cf-submit" type="submit" disabled={status === "sending"}>
                  {status === "sending" ? "Envoi en cours…" : "Envoyer le message"}
                </button>
                {status === "sent" && (
                  <p className="cf-status cf-ok" role="status">
                    Merci ! Votre message a bien été envoyé. Nous vous répondons rapidement.
                  </p>
                )}
                {status === "error" && (
                  <p className="cf-status cf-err" role="alert">
                    L&apos;envoi a échoué. Réessayez ou écrivez-nous à contactservice@sntechguardcom.com.
                  </p>
                )}
              </form>
            </div>

            {/* Bande latérale dorée */}
            <div className="ecard-side-stripe" aria-hidden="true"/>

          </div>


        </div>

      </div>

      <style>{`
        /* ── Section ─────────────────────────────────────────── */
        .contact-section {
          background: var(--bg-alt);
          padding: clamp(40px, 6vw, 72px) var(--gutter) clamp(72px, 10vw, 128px);
        }
        .contact-inner {
          max-width: var(--max);
          margin: 0 auto;
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 36px;
        }

        /* ── En-tête ─────────────────────────────────────────── */
        .contact-header { text-align: center; }
        .contact-tag {
          display: inline-block;
          font-size: .72rem;
          font-weight: 600;
          letter-spacing: .14em;
          text-transform: uppercase;
          color: var(--gold);
          border: 1px solid var(--gold-soft);
          border-radius: 100px;
          padding: 4px 14px;
          margin-bottom: 20px;
        }
        .contact-title {
          font-family: var(--font-display);
          font-size: clamp(2rem, 4vw, 3.2rem);
          font-weight: 700;
          color: var(--ink);
          margin: 0 0 16px;
          line-height: 1.1;
        }
        .contact-title-em { color: var(--gold); font-style: italic; }
        .contact-sub {
          font-size: 1.05rem;
          color: var(--muted);
          max-width: 480px;
          margin: 0 auto;
          line-height: 1.65;
        }

        /* ── E-CARD ──────────────────────────────────────────── */
        .ecard-wrap {
          display: flex;
          flex-direction: column;
          align-items: center;
          gap: 20px;
        }
        .ecard {
          position: relative;
          display: flex;
          width: min(1200px, 96vw);
          border-radius: 20px;
          box-shadow:
            0 0 0 1px rgba(201,161,74,.22),
            0 4px 12px rgba(0,0,0,.06),
            0 24px 64px rgba(0,0,0,.10),
            0 0 60px rgba(201,161,74,.08);
          background: #fff;
          overflow: hidden;
          transition: transform .4s var(--ease-soft), box-shadow .4s var(--ease-soft);
        }
        .ecard:hover {
          transform: translateY(-5px) scale(1.005);
          box-shadow:
            0 0 0 1px rgba(201,161,74,.30),
            0 8px 24px rgba(0,0,0,.08),
            0 32px 80px rgba(0,0,0,.13),
            0 0 80px rgba(201,161,74,.12);
        }

        /* Recto */
        .ecard-recto {
          flex: 1;
          padding: 40px 40px 32px;
          position: relative;
          overflow: hidden;
        }
        .ecard-bg-ornament {
          position: absolute;
          inset: 0;
          pointer-events: none;
        }
        .ecard-bg-ornament svg { width: 100%; height: 100%; }

        /* Identité */
        .ecard-identity {
          display: flex;
          align-items: center;
          gap: 14px;
          margin-bottom: 28px;
          position: relative;
        }
        .ecard-logo-mark {
          width: 52px;
          height: 52px;
          border-radius: 12px;
          background: var(--gold-tint);
          border: 1px solid var(--gold-soft);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .ecard-company {
          font-family: var(--font-display);
          font-size: 1.35rem;
          font-weight: 700;
          color: var(--ink);
          letter-spacing: .03em;
        }
        .ecard-tagline {
          font-size: .78rem;
          color: var(--muted);
          margin-top: 2px;
          letter-spacing: .05em;
        }

        /* Divider */
        .ecard-divider {
          height: 1px;
          background: linear-gradient(90deg, var(--gold-soft), transparent);
          margin-bottom: 24px;
          position: relative;
        }

        /* Contacts */
        .ecard-contacts {
          list-style: none;
          margin: 0 0 28px;
          padding: 0;
          display: flex;
          flex-direction: column;
          gap: 4px;
          position: relative;
        }
        .ecard-contact-row {
          display: flex;
          align-items: center;
          gap: 14px;
          padding: 12px 14px;
          border-radius: 10px;
          text-decoration: none;
          color: inherit;
          transition: background .2s, transform .2s;
        }
        .ecard-contact-row:hover {
          background: var(--gold-tint);
          transform: translateX(5px);
        }
        .ecard-contact-row:hover .ecard-contact-arrow {
          opacity: 1;
          transform: translateX(0);
        }
        .ecard-contact-icon {
          width: 36px;
          height: 36px;
          border-radius: 8px;
          background: var(--bg-alt);
          border: 1px solid var(--line);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold-strong);
          flex-shrink: 0;
        }
        .ecard-contact-info {
          flex: 1;
          display: flex;
          flex-direction: column;
          gap: 1px;
          min-width: 0;
        }
        .ecard-contact-label {
          font-size: .68rem;
          font-weight: 600;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .ecard-contact-value {
          font-size: .92rem;
          color: var(--ink);
          font-weight: 500;
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .ecard-contact-arrow {
          font-size: .8rem;
          color: var(--gold);
          opacity: 0;
          transform: translateX(-6px);
          transition: opacity .2s, transform .2s;
        }

        /* Footer carte */
        .ecard-footer {
          display: flex;
          align-items: center;
          justify-content: space-between;
          gap: 12px;
          position: relative;
          flex-wrap: wrap;
        }
        .ecard-socials { display: flex; gap: 8px; }
        .ecard-social-btn {
          font-size: .72rem;
          font-weight: 600;
          letter-spacing: .08em;
          color: var(--muted);
          text-decoration: none;
          border: 1px solid var(--line);
          border-radius: 100px;
          padding: 4px 12px;
          transition: border-color .2s, color .2s;
        }
        .ecard-social-btn:hover {
          border-color: var(--gold);
          color: var(--gold-strong);
        }
        .ecard-copy-btn {
          font-size: .78rem;
          font-weight: 600;
          letter-spacing: .06em;
          color: var(--gold-strong);
          background: var(--gold-tint);
          border: 1px solid var(--gold-soft);
          border-radius: 100px;
          padding: 6px 16px;
          cursor: pointer;
          transition: background .2s, transform .15s;
        }
        .ecard-copy-btn:hover { background: var(--gold-soft); transform: scale(1.03); }
        .ecard-copy-btn:active { transform: scale(.97); }

        /* Bande latérale */
        .ecard-side-stripe {
          width: 36px;
          background: linear-gradient(180deg, var(--gold) 0%, var(--gold-strong) 100%);
          display: flex;
          align-items: center;
          justify-content: center;
          flex-shrink: 0;
        }
        .ecard-side-text {
          font-size: .6rem;
          font-weight: 700;
          letter-spacing: .18em;
          text-transform: uppercase;
          color: #fff;
          writing-mode: vertical-rl;
          transform: rotate(180deg);
          opacity: .85;
        }

        /* Badge */
        .ecard-badge {
          display: flex;
          align-items: center;
          gap: 8px;
          font-size: .8rem;
          color: var(--muted);
          font-weight: 500;
        }
        .ecard-badge-dot {
          width: 8px;
          height: 8px;
          border-radius: 50%;
          background: #22c55e;
          box-shadow: 0 0 0 3px rgba(34,197,94,.2);
          animation: pulse-dot 2s infinite;
        }
        @keyframes pulse-dot {
          0%, 100% { box-shadow: 0 0 0 3px rgba(34,197,94,.2); }
          50%       { box-shadow: 0 0 0 6px rgba(34,197,94,.05); }
        }


        /* Formulaire de contact */
        .ecard-recto { flex: 0.9; }
        .ecard-form-panel {
          flex: 1.1;
          padding: 40px;
          background: var(--bg-alt);
          border-left: 1px solid var(--line);
          position: relative;
        }
        .ecard-form-kicker {
          font-family: var(--font-mono);
          font-size: .68rem;
          font-weight: 600;
          letter-spacing: .16em;
          text-transform: uppercase;
          color: var(--gold-strong);
        }
        .ecard-form-title {
          font-family: var(--font-display);
          font-size: 1.6rem;
          font-weight: 600;
          color: var(--ink);
          margin: 6px 0 22px;
        }
        .cf-form { display: grid; gap: 14px; }
        .cf-row { display: grid; grid-template-columns: 1fr 1fr; gap: 14px; }
        .cf-field { display: grid; gap: 6px; min-width: 0; }
        .cf-field span {
          font-size: .7rem;
          font-weight: 600;
          letter-spacing: .1em;
          text-transform: uppercase;
          color: var(--muted);
        }
        .cf-field input, .cf-field select, .cf-field textarea {
          width: 100%;
          font-family: var(--font-sans);
          font-size: .92rem;
          color: var(--ink);
          background: #fff;
          border: 1px solid var(--line);
          border-radius: 10px;
          padding: 12px 14px;
          transition: border-color .2s, box-shadow .2s;
        }
        .cf-field textarea { resize: vertical; min-height: 120px; }
        .cf-field input:focus, .cf-field select:focus, .cf-field textarea:focus {
          outline: none;
          border-color: var(--gold);
          box-shadow: 0 0 0 3px var(--gold-glow);
        }
        .cf-hp { position: absolute; left: -9999px; width: 1px; height: 1px; opacity: 0; }
        .cf-submit {
          justify-self: start;
          font-family: var(--font-sans);
          font-size: .88rem;
          font-weight: 600;
          letter-spacing: .03em;
          color: #fff;
          background: var(--ink);
          border: 0;
          border-radius: 999px;
          padding: 14px 30px;
          cursor: pointer;
          transition: background .25s, transform .2s, box-shadow .25s;
        }
        .cf-submit:hover:not(:disabled) { background: var(--gold); transform: translateY(-2px); box-shadow: 0 8px 20px var(--gold-glow); }
        .cf-submit:disabled { opacity: .6; cursor: wait; }
        .cf-status { margin: 0; font-size: .85rem; line-height: 1.6; padding: 12px 16px; border-radius: 10px; }
        .cf-ok { color: #1f6b3a; background: #eaf6ee; border: 1px solid #bfe3cb; }
        .cf-err { color: #9b2c2c; background: #fbeeee; border: 1px solid #efc4c4; }
        @media (max-width: 980px) {
          .ecard { flex-direction: column; }
          .ecard-form-panel { border-left: 0; border-top: 1px solid var(--line); }
          .ecard-side-stripe { width: 100%; height: 6px; }
        }
        @media (max-width: 520px) {
          .ecard-form-panel { padding: 28px 18px; }
          .cf-row { grid-template-columns: 1fr; }
          .cf-submit { width: 100%; }
        }

        /* Responsive tablette */
        @media (max-width: 760px) {
          .ecard { flex-direction: column; }
          .ecard-side-stripe { width: 100%; height: 6px; }
          .ecard-recto { padding: 32px 28px 28px; }
        }

        /* Responsive mobile */
        @media (max-width: 520px) {
          .ecard-recto { padding: 24px 18px 20px; }
          .ecard-contact-value { font-size: .82rem; }
          .ecard-footer { flex-direction: column; align-items: flex-start; gap: 10px; }
          .ecard-company { font-size: 1.1rem; }
          .ecard-copy-btn { width: 100%; text-align: center; justify-content: center; }
          .ecard-socials { flex-wrap: wrap; }
          .ecard-contact-row { padding: 10px 10px; }
          .ecard-contact-icon { width: 32px; height: 32px; }
        }

        /* Très petit mobile */
        @media (max-width: 380px) {
          .ecard-recto { padding: 20px 14px 18px; }
          .ecard-contact-label { font-size: .62rem; }
          .ecard-contact-value { font-size: .78rem; }
          .ecard-social-btn { font-size: .66rem; padding: 3px 9px; }
        }
      `}</style>
    </section>
  );
}
