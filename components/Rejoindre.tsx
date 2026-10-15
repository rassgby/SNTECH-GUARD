"use client";

import { useState } from "react";

const EMAIL = "contactservice@sntechguardcom.com";
const MAX_CV = 4 * 1024 * 1024;

const PERKS = [
  {
    title: "Mission qui a du sens",
    icon: <path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z" />,
  },
  {
    title: "Environnement de croissance",
    icon: (
      <>
        <circle cx="12" cy="12" r="10" />
        <path d="M12 8v4l3 3" />
      </>
    ),
  },
  {
    title: "Équipe soudée",
    icon: (
      <>
        <path d="M17 21v-2a4 4 0 0 0-4-4H5a4 4 0 0 0-4 4v2" />
        <circle cx="9" cy="7" r="4" />
        <path d="M23 21v-2a4 4 0 0 0-3-3.87M16 3.13a4 4 0 0 1 0 7.75" />
      </>
    ),
  },
  {
    title: "Projets concrets",
    icon: <polyline points="22 12 18 12 15 21 9 3 6 12 2 12" />,
  },
];

export default function Rejoindre() {
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [error, setError] = useState("");
  const [fileName, setFileName] = useState("");

  const onSubmit = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const data = new FormData(form);
    const cv = data.get("cv");
    if (cv instanceof File && cv.size > MAX_CV) {
      setError("Le CV dépasse 4 Mo.");
      setStatus("error");
      return;
    }
    setStatus("sending");
    setError("");
    try {
      const res = await fetch("/api/candidature", { method: "POST", body: data });
      if (!res.ok) {
        const j = await res.json().catch(() => ({}));
        throw new Error(j.error || String(res.status));
      }
      setStatus("sent");
      setFileName("");
      form.reset();
    } catch (err) {
      setError(err instanceof Error && err.message && !/^\d+$/.test(err.message) ? err.message : "");
      setStatus("error");
    }
  };

  return (
    <section className="rejoindre-section" id="rejoindre">
      <div className="rejoindre-inner">
        <div className="section-tag" style={{ marginBottom: "24px" }}>Carrières</div>

        <div className="rejoindre-card">
          <div className="rejoindre-bg-orb" aria-hidden="true" />

          <div className="rejoindre-left">
            <h2 className="rejoindre-title">
              Vous voulez bâtir<br />
              la cybersécurité<br />
              <span className="gold">de demain ?</span>
            </h2>

            <p className="rejoindre-desc">
              SNTECH GUARD grandit et cherche des personnes passionnées, rigoureuses et engagées.
              Que vous soyez expert ou en reconversion, si la sécurité numérique vous anime — votre place est ici.
            </p>

            <ul className="rejoindre-perks">
              {PERKS.map((p) => (
                <li key={p.title}>
                  <span className="rejoindre-perk-icon" aria-hidden="true">
                    <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round">
                      {p.icon}
                    </svg>
                  </span>
                  {p.title}
                </li>
              ))}
            </ul>
          </div>

          <div className="rejoindre-right">
            <form className="rj-form" onSubmit={onSubmit}>
              <h3 className="rj-form-title">Envoyer ma candidature</h3>
              <input name="name" type="text" placeholder="Nom et prénom" autoComplete="name" required />
              <div className="rj-row">
                <input name="email" type="email" placeholder="Email" autoComplete="email" required />
                <input name="phone" type="tel" placeholder="Téléphone" autoComplete="tel" />
              </div>
              <input name="role" type="text" placeholder="Poste ou domaine visé" />
              <textarea name="message" placeholder="Parlez-nous de votre parcours et de ce qui vous motive…" />
              <label className="rj-file">
                <input
                  name="cv"
                  type="file"
                  accept=".pdf,.doc,.docx,application/pdf,application/msword,application/vnd.openxmlformats-officedocument.wordprocessingml.document"
                  onChange={(e) => setFileName(e.target.files?.[0]?.name ?? "")}
                />
                <span className="rj-file-btn">Joindre mon CV</span>
                <span className="rj-file-name">{fileName || "PDF, DOC ou DOCX · 4 Mo max (facultatif)"}</span>
              </label>
              <input
                name="website"
                type="text"
                tabIndex={-1}
                autoComplete="off"
                aria-hidden="true"
                className="fm-hp"
              />
              <button className="rejoindre-cta" type="submit" disabled={status === "sending"}>
                {status === "sending" ? "Envoi en cours…" : "Envoyer ma candidature"}
                <span className="arrow">→</span>
              </button>
              {status === "sent" && (
                <p className="fm-status fm-status-ok" role="status">
                  Merci ! Votre candidature a bien été envoyée. Nous revenons vers vous rapidement.
                </p>
              )}
              {status === "error" && (
                <p className="fm-status fm-status-err" role="alert">
                  {error || "L'envoi a échoué."} Réessayez ou écrivez-nous à {EMAIL}.
                </p>
              )}
            </form>
          </div>
        </div>
      </div>

      <style>{`
        .rejoindre-section {
          background: var(--bg);
          padding: clamp(72px, 9vw, 128px) var(--gutter);
        }
        .rejoindre-inner {
          max-width: var(--max);
          margin: 0 auto;
        }

        /* Card principale — Thème Clair */
        .rejoindre-card {
          position: relative;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 64px;
          background: linear-gradient(135deg, #ffffff 0%, var(--bg-alt) 100%);
          border: 1px solid var(--line);
          border-radius: 24px;
          padding: clamp(40px, 5vw, 72px);
          overflow: hidden;
          box-shadow:
            0 20px 60px rgba(201,161,74,.08),
            0 4px 20px rgba(14,14,16,.03);
        }

        /* Orbe décoratif clair */
        .rejoindre-bg-orb {
          position: absolute;
          top: -120px; right: -120px;
          width: 480px; height: 480px;
          border-radius: 50%;
          background: radial-gradient(circle, rgba(201,161,74,.15) 0%, transparent 70%);
          pointer-events: none;
        }

        /* Colonne gauche */
        .rejoindre-left {
          display: flex;
          flex-direction: column;
          gap: 24px;
          position: relative;
        }
        .rejoindre-badge {
          display: inline-flex;
          align-items: center;
          gap: 8px;
          font-size: .72rem;
          font-weight: 600;
          letter-spacing: .12em;
          text-transform: uppercase;
          color: var(--gold-strong);
          border: 1px solid rgba(201,161,74,.3);
          border-radius: 100px;
          padding: 5px 14px;
          width: fit-content;
        }
        .rejoindre-dot {
          width: 7px; height: 7px;
          border-radius: 50%;
          background: var(--gold-strong);
          box-shadow: 0 0 0 3px rgba(201,161,74,.25);
          animation: pulse-dot 2s infinite;
        }
        .rejoindre-title {
          font-family: var(--font-display);
          font-size: clamp(2rem, 3.5vw, 2.8rem);
          font-weight: 700;
          color: var(--ink);
          line-height: 1.15;
          margin: 0;
        }
        .rejoindre-title .gold {
          color: var(--gold-strong);
        }
        .rejoindre-desc {
          font-size: 1rem;
          color: var(--ink-soft);
          line-height: 1.7;
          margin: 0;
          max-width: 420px;
        }
        .rejoindre-cta {
          display: inline-flex;
          align-items: center;
          gap: 10px;
          background: var(--gold);
          color: #ffffff;
          font-weight: 600;
          font-size: .92rem;
          letter-spacing: .04em;
          padding: 14px 28px;
          border-radius: 100px;
          text-decoration: none;
          width: fit-content;
          transition: background .2s, transform .15s, box-shadow .2s;
          box-shadow: 0 4px 20px rgba(201,161,74,.25);
          margin-top: 8px;
        }
        .rejoindre-cta:hover {
          background: var(--gold-strong);
          color: #ffffff;
          transform: translateY(-2px);
          box-shadow: 0 8px 28px rgba(201,161,74,.4);
        }
        .rejoindre-cta .arrow { transition: transform .2s; }
        .rejoindre-cta:hover .arrow { transform: translateX(4px); }

        /* Colonne droite */
        .rejoindre-right {
          display: flex;
          flex-direction: column;
          gap: 20px;
          justify-content: center;
          position: relative;
        }
        .rejoindre-perk {
          display: flex;
          align-items: flex-start;
          gap: 16px;
          padding: 20px;
          border-radius: 16px;
          background: #ffffff;
          border: 1px solid var(--line-soft);
          box-shadow: 0 4px 16px rgba(14,14,16,.02);
          transition: all .25s var(--ease);
        }
        .rejoindre-perk:hover {
          background: var(--gold-tint);
          border-color: var(--gold-soft);
          transform: translateX(4px);
          box-shadow: 0 8px 24px rgba(201,161,74,.12);
        }
        .rejoindre-perk-icon {
          width: 42px; height: 42px;
          border-radius: 12px;
          background: var(--gold-tint);
          border: 1px solid rgba(201,161,74,.25);
          display: flex;
          align-items: center;
          justify-content: center;
          color: var(--gold-strong);
          flex-shrink: 0;
        }
        .rejoindre-perk-title {
          font-size: .95rem;
          font-weight: 600;
          color: var(--ink);
          margin-bottom: 4px;
        }
        .rejoindre-perk-desc {
          font-size: .85rem;
          color: var(--muted);
          line-height: 1.5;
        }

        /* Atouts compacts */
        .rejoindre-perks {
          list-style: none;
          margin: 8px 0 0;
          padding: 0;
          display: grid;
          grid-template-columns: 1fr 1fr;
          gap: 12px 20px;
        }
        .rejoindre-perks li {
          display: flex;
          align-items: center;
          gap: 10px;
          font-size: .88rem;
          font-weight: 600;
          color: var(--ink);
        }

        .rejoindre-perks .rejoindre-perk-icon { width: 34px; height: 34px; border-radius: 10px; }

        /* Formulaire */
        .rj-form {
          display: grid;
          gap: 12px;
          padding: clamp(20px, 2.4vw, 32px);
          background: #ffffff;
          border: 1px solid var(--line-soft);
          border-radius: 16px;
          box-shadow: 0 4px 16px rgba(14,14,16,.04);
        }
        .rj-form-title {
          margin: 0 0 4px;
          font-family: var(--font-display);
          font-size: 1.25rem;
          font-weight: 600;
          color: var(--ink);
        }
        .rj-row { display: grid; grid-template-columns: 1fr 1fr; gap: 12px; }
        .rj-form input[type="text"],
        .rj-form input[type="email"],
        .rj-form input[type="tel"],
        .rj-form textarea {
          width: 100%;
          background: #fff;
          border: 1px solid var(--line);
          border-radius: 12px;
          color: var(--ink);
          font-family: var(--font-sans);
          font-size: 14px;
          padding: 13px 16px;
          transition: border-color .2s, box-shadow .2s;
        }
        .rj-form textarea { min-height: 110px; resize: vertical; }
        .rj-form input:focus,
        .rj-form textarea:focus {
          outline: none;
          border-color: var(--gold);
          box-shadow: 0 0 0 3px var(--gold-glow);
        }
        .rj-file {
          display: flex;
          align-items: center;
          gap: 12px;
          cursor: pointer;
        }
        .rj-file input { position: absolute; width: 1px; height: 1px; opacity: 0; pointer-events: none; }
        .rj-file:focus-within .rj-file-btn { box-shadow: 0 0 0 3px var(--gold-glow); }
        .rj-file-btn {
          flex-shrink: 0;
          font-size: 13px;
          font-weight: 600;
          color: var(--gold-strong);
          background: var(--gold-tint);
          border: 1px solid var(--gold-soft);
          border-radius: 999px;
          padding: 9px 16px;
          transition: background .2s;
        }
        .rj-file:hover .rj-file-btn { background: var(--gold-soft); }
        .rj-file-name {
          font-size: 12.5px;
          color: var(--muted);
          overflow: hidden;
          text-overflow: ellipsis;
          white-space: nowrap;
        }
        .rj-form .rejoindre-cta { border: 0; cursor: pointer; font-family: inherit; justify-self: start; margin-top: 4px; }
        .rj-form .rejoindre-cta:disabled { opacity: .6; cursor: wait; transform: none; }
        @media (max-width: 520px) {
          .rj-row { grid-template-columns: 1fr; }
          .rejoindre-perks { grid-template-columns: 1fr; }
          .rj-file { flex-wrap: wrap; }
        }

        /* Responsive */
        @media (max-width: 860px) {
          .rejoindre-card {
            grid-template-columns: 1fr;
            gap: 40px;
          }
          .rejoindre-bg-orb { display: none; }
        }
        @media (max-width: 480px) {
          .rejoindre-card { padding: 32px 24px; }
          .rejoindre-title { font-size: clamp(1.7rem, 8vw, 2.2rem); }
        }
      `}</style>
    </section>
  );
}
