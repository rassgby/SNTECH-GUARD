"use client";

import { useMemo, useState } from "react";
import {
  COURSES,
  OPTIONS,
  PACKS,
  type Course,
  type PackOption,
} from "./formationsData";

type TabId = "packs" | "marques" | "approche";

type SelectableItem = {
  id: string;
  label: string;
};

type BrandItem = (Course | PackOption) & { brand: string };

const BRAND_ORDER = [
  "Cisco",
  "Microsoft",
  "EC-Council",
  "Fortinet",
  "Palo Alto Networks",
  "F5",
  "ISO/IEC 27001",
  "ISO/IEC 27005",
  "VMware",
  "Cyber Resilience",
  "SNTECH GUARD",
];

const STEPS = [
  {
    tag: "01 · Comprendre",
    title: "Évaluer les besoins",
    desc: "Identifier les publics, les priorités de sécurité, les risques métier et les objectifs de montée en compétences.",
  },
  {
    tag: "02 · Renforcer",
    title: "Former et préparer",
    desc: "Choisir des modules techniques, de sensibilisation ou de gouvernance avec des objectifs adaptés au contexte.",
  },
  {
    tag: "03 · Mesurer",
    title: "Évaluer les acquis",
    desc: "Prévoir des évaluations, exercices, mises en situation et recommandations selon la nature du programme.",
  },
  {
    tag: "04 · Progresser",
    title: "Construire la suite",
    desc: "Définir les prochaines étapes pour renforcer la posture de sécurité et la résilience de l'organisation.",
  },
];

const EMAIL = "contactservice@sntechguardcom.com";

function brandOf(vendor: string): string {
  if (/ISO\/IEC 27001/.test(vendor)) return "ISO/IEC 27001";
  if (["XAM-XAM", "KILIFA", "SNTECH GUARD"].includes(vendor)) return "SNTECH GUARD";
  return vendor;
}

function isOption(x: Course | PackOption): x is PackOption {
  return "ref" in x;
}

function itemLabel(x: Course | PackOption): string {
  if (isOption(x)) return `${x.ref} — ${x.title} (${x.duration})`;
  return x.title.startsWith(x.vendor) ? x.title : `${x.vendor} — ${x.title}`;
}

export default function FormationsSensibilisation() {
  const [tab, setTab] = useState<TabId>("packs");
  const [packFilter, setPackFilter] = useState<string>("ALL");
  const [brandFilter, setBrandFilter] = useState<string>("ALL");
  const [query, setQuery] = useState("");
  const [status, setStatus] = useState<"idle" | "sending" | "sent" | "error">("idle");
  const [selected, setSelected] = useState<Map<string, SelectableItem>>(new Map());

  const items: BrandItem[] = useMemo(
    () =>
      [...OPTIONS, ...COURSES].map((x) => ({
        ...x,
        brand: brandOf(x.vendor),
      })) as BrandItem[],
    []
  );

  const brands = useMemo(
    () => BRAND_ORDER.filter((b) => items.some((x) => x.brand === b)),
    [items]
  );

  const filteredGroups = useMemo(() => {
    const q = query.trim().toLowerCase();
    return brands
      .filter((b) => brandFilter === "ALL" || brandFilter === b)
      .map((b) => ({
        brand: b,
        list: items.filter((x) => {
          if (x.brand !== b) return false;
          if (!q) return true;
          const hay = [
            x.title,
            x.vendor,
            x.brand,
            "domain" in x ? x.domain : "",
            x.target,
            x.cert,
            isOption(x) ? x.ref : "",
          ]
            .join(" ")
            .toLowerCase();
          return hay.includes(q);
        }),
      }))
      .filter((g) => g.list.length > 0);
  }, [brands, brandFilter, items, query]);

  const toggle = (item: Course | PackOption, on: boolean) => {
    setSelected((prev) => {
      const next = new Map(prev);
      if (on) next.set(item.id, { id: item.id, label: itemLabel(item) });
      else next.delete(item.id);
      return next;
    });
  };

  const scrollToDevis = () => {
    document.getElementById("devis")?.scrollIntoView({ behavior: "smooth", block: "start" });
  };

  const selectedList = [...selected.values()];

  const submitQuote = async (e: React.FormEvent<HTMLFormElement>) => {
    e.preventDefault();
    const form = e.currentTarget;
    const f = new FormData(form);
    setStatus("sending");
    try {
      const res = await fetch("/api/devis", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: f.get("name"),
          company: f.get("company"),
          email: f.get("email"),
          phone: f.get("phone"),
          selection: f.get("selection"),
          message: f.get("message"),
          website: f.get("website"),
        }),
      });
      if (!res.ok) throw new Error(String(res.status));
      setStatus("sent");
      form.reset();
      setSelected(new Map());
    } catch {
      setStatus("error");
    }
  };

  const renderOption = (x: PackOption) => (
    <article className="fm-card" key={x.id}>
      <div className="fm-ref">{x.ref}</div>
      <div className="fm-vendor">{x.vendor}</div>
      <h4 className="fm-card-title">{x.title}</h4>
      <div className="fm-meta">
        <span>{x.duration}</span>
      </div>
      <p className="fm-hook">{x.hook}</p>
      <p className="fm-line">
        <strong>Pour qui :</strong> {x.target}
      </p>
      <div className="fm-cert">
        <strong>Résultat :</strong>
        <br />
        {x.cert}
      </div>
      <details className="fm-details">
        <summary>Prérequis et validité</summary>
        <p>{x.prereq}</p>
        <p>
          <strong>Validité :</strong> {x.validity}
        </p>
      </details>
      <label className="fm-choose">
        <input
          type="checkbox"
          checked={selected.has(x.id)}
          onChange={(e) => toggle(x, e.target.checked)}
        />
        Ajouter au devis
      </label>
    </article>
  );

  const renderCourse = (x: Course) => (
    <article className="fm-card" key={x.id}>
      <div className="fm-vendor">
        {x.vendor} · {x.domain}
      </div>
      <h4 className="fm-card-title">{x.title}</h4>
      <div className="fm-meta">
        <span>{x.level}</span>
      </div>
      <p className="fm-line">
        <strong>Public cible :</strong> {x.target}
      </p>
      <p className="fm-line">
        <strong>Objectif :</strong> {x.objective}
      </p>
      <p className="fm-line">
        <strong>Bénéfice entreprise :</strong> {x.benefit}
      </p>
      <div className="fm-cert">
        <strong>Certification / validation :</strong>
        <br />
        {x.cert}
      </div>
      <label className="fm-choose">
        <input
          type="checkbox"
          checked={selected.has(x.id)}
          onChange={(e) => toggle(x, e.target.checked)}
        />
        Ajouter au devis
      </label>
    </article>
  );

  const tabs: { id: TabId; label: string; count?: number }[] = [
    { id: "packs", label: "Packs", count: PACKS.length },
    { id: "marques", label: "Formations par marque", count: brands.length },
    { id: "approche", label: "Notre approche" },
  ];

  return (
    <section className="fs-section" id="formations">
      <div className="fs-inner">
        <div className="fs-header">
          <div className="section-tag" style={{ justifyContent: "center" }}>
            Catalogue de Formations
          </div>
          <h2 className="fs-headline">
            Anticiper les menaces. <span className="gold">Renforcer la confiance.</span>
          </h2>
          <p className="fs-intro">
            Des programmes de sensibilisation, des formations techniques et des parcours de
            gouvernance pour aider les entreprises et les institutions à protéger leurs
            informations, sécuriser leurs infrastructures et mieux décider face aux risques cyber.
          </p>
          <div className="fm-brandpills">
            {["Cisco", "Fortinet", "Palo Alto Networks", "Microsoft", "F5", "ISO/IEC 27001", "VMware", "Cyber Resilience"].map(
              (b) => (
                <span key={b}>{b}</span>
              )
            )}
          </div>
        </div>

        {/* Mini menu */}
        <div className="fm-menu" id="formations-menu">
          <div className="fm-menu-inner" role="tablist" aria-label="Menu formation">
            {tabs.map((t) => (
              <button
                key={t.id}
                role="tab"
                aria-selected={tab === t.id}
                className={`fm-menu-tab ${tab === t.id ? "active" : ""}`}
                onClick={() => setTab(t.id)}
                type="button"
              >
                {t.label}
                {t.count !== undefined && <b>{t.count}</b>}
              </button>
            ))}
            <button type="button" className="fm-menu-tab fm-menu-cta" onClick={scrollToDevis}>
              Demander un devis
              {selected.size > 0 && <b>{selected.size}</b>}
            </button>
          </div>
        </div>

        {/* ── PACKS ── */}
        {tab === "packs" && (
          <div className="fm-panel" role="tabpanel">
            <div className="fm-panel-head">
              <h3>
                Choisissez votre pack, <span className="gold">puis vos options.</span>
              </h3>
              <p>
                Chaque formation est indépendante : prenez une option ou plusieurs, dans un ou
                plusieurs packs. Rappelez la référence (ex. SUTURA-01) dans votre demande de devis.
              </p>
            </div>

            <div className="fm-chips">
              {["ALL", ...PACKS.map((p) => p.id)].map((id) => (
                <button
                  key={id}
                  type="button"
                  className={`fm-chip ${packFilter === id ? "active" : ""}`}
                  onClick={() => setPackFilter(id)}
                >
                  {id === "ALL" ? "Tous les packs" : id}
                </button>
              ))}
            </div>

            {PACKS.filter((p) => packFilter === "ALL" || packFilter === p.id).map((p) => (
              <div className="fm-packblock" key={p.id}>
                <div className="fm-packhead">
                  <div>
                    <div className="fc-kicker">Pack · {p.count} options</div>
                    <h3>
                      {p.id} — {p.head}
                    </h3>
                    <p>{p.tag}</p>
                  </div>
                  <div className="fm-badges">
                    {p.brands.map((b) => (
                      <span key={b}>{b}</span>
                    ))}
                  </div>
                </div>
                <div className="fm-opts">
                  {OPTIONS.filter((o) => o.pack === p.id).map(renderOption)}
                </div>
              </div>
            ))}

            <p className="fm-fine">
              Codes d&apos;examen, durées et disponibilités sont à confirmer auprès de l&apos;éditeur ou de l&apos;organisme de certification.
            </p>
          </div>
        )}

        {/* ── MARQUES ── */}
        {tab === "marques" && (
          <div className="fm-panel" role="tabpanel">
            <div className="fm-panel-head">
              <h3>
                Catalogue de formations <span className="gold">en cybersécurité.</span>
              </h3>
              <p>
                Choisissez une marque pour n&apos;afficher que ses formations, ou gardez « Toutes les
                marques » pour tout voir. Les certifications cibles sont indicatives : le parcours
                exact dépend des prérequis, de la version du programme et de l&apos;organisme de
                certification.
              </p>
            </div>

            <input
              className="fm-search"
              type="search"
              placeholder="Rechercher une formation, une technologie ou un public…"
              value={query}
              onChange={(e) => setQuery(e.target.value)}
            />

            <div className="fm-chips">
              <button
                type="button"
                className={`fm-chip ${brandFilter === "ALL" ? "active" : ""}`}
                onClick={() => setBrandFilter("ALL")}
              >
                Toutes les marques ({items.length})
              </button>
              {brands.map((b) => (
                <button
                  key={b}
                  type="button"
                  className={`fm-chip ${brandFilter === b ? "active" : ""}`}
                  onClick={() => setBrandFilter(b)}
                >
                  {b} ({items.filter((x) => x.brand === b).length})
                </button>
              ))}
            </div>

            {filteredGroups.length === 0 && (
              <p className="fm-empty">Aucune formation ne correspond à votre recherche.</p>
            )}

            {filteredGroups.map((g) => (
              <div className="fm-brandgroup" key={g.brand}>
                <div className="fm-brandhead">
                  <h3>{g.brand}</h3>
                  <span>{g.list.length} formation(s)</span>
                </div>
                <div className="fm-opts">
                  {g.list.map((x) => (isOption(x) ? renderOption(x) : renderCourse(x)))}
                </div>
              </div>
            ))}

            <p className="fm-fine">
              Les titres ont été reformulés à des fins commerciales. Les cours officiels, examens,
              appellations et disponibilités de certification doivent être confirmés auprès de
              l&apos;éditeur ou de l&apos;organisme concerné avant commercialisation.
            </p>
          </div>
        )}

        {/* ── APPROCHE ── */}
        {tab === "approche" && (
          <div className="fm-panel" role="tabpanel">
            <div className="fm-panel-head">
              <h3>
                Un parcours adapté à <span className="gold">votre maturité cyber.</span>
              </h3>
              <p>
                Nous pouvons combiner sensibilisation, montée en compétences techniques,
                gouvernance et préparation à la continuité pour construire un parcours cohérent
                selon vos enjeux.
              </p>
            </div>
            <div className="fm-steps">
              {STEPS.map((s) => (
                <div className="fm-step" key={s.tag}>
                  <div className="fc-kicker">{s.tag}</div>
                  <h4>{s.title}</h4>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        )}

        {/* ── DEVIS (toujours en bas de page) ── */}
        <div className="fm-devis" id="devis">
            <div className="fm-quote">
              <div>
                <div className="fc-kicker">Votre projet</div>
                <h3 className="fm-quote-title">
                  Construisons votre parcours <span className="gold">cybersécurité.</span>
                </h3>
                <p className="fm-quote-text">
                  Indiquez vos coordonnées et les formations qui vous intéressent. Vous pouvez
                  choisir plusieurs modules, ajouter des options de nos packs (SUTURA,
                  TERANGA, FANGA, YOON, PALO ALTO, XAM-XAM, KILIFA) et préciser le nombre de
                  participants ainsi que votre calendrier.
                </p>
                <p className="fm-quote-text">
                  <strong>SNTECH GUARD SUARL</strong>
                  <br />
                  Dakar, Sénégal
                  <br />
                  {EMAIL}
                  <br />
                  +221 77 162 88 08
                </p>
              </div>
              <div>
                <p className="fm-count">
                  Sélection actuelle : <b>{selected.size}</b> programme(s)
                </p>
                <form className="fm-form" onSubmit={submitQuote}>
                  <input name="name" type="text" placeholder="Nom et prénom" required />
                  <input name="company" type="text" placeholder="Entreprise / organisation" required />
                  <input name="email" type="email" placeholder="Email professionnel" required />
                  <input name="phone" type="tel" placeholder="Téléphone" />
                  <textarea
                    name="selection"
                    placeholder="Sélectionnez des formations ou choisissez des options de packs"
                    value={selectedList.map((s) => s.label).join("\n")}
                    readOnly
                  />
                  <textarea
                    name="message"
                    placeholder="Votre besoin, nombre de participants, période souhaitée, format présentiel/distanciel…"
                  />
                  <input
                    name="website"
                    type="text"
                    tabIndex={-1}
                    autoComplete="off"
                    aria-hidden="true"
                    className="fm-hp"
                  />
                  <button className="fc-btn fm-btn-reset" type="submit" disabled={status === "sending"}>
                    <span>{status === "sending" ? "Envoi en cours…" : "Envoyer ma demande de devis"}</span>
                  </button>
                </form>
                {status === "sent" && (
                  <p className="fm-status fm-status-ok" role="status">
                    Merci ! Votre demande a bien été envoyée. Nous vous répondons rapidement.
                  </p>
                )}
                {status === "error" && (
                  <p className="fm-status fm-status-err" role="alert">
                    L&apos;envoi a échoué. Réessayez ou écrivez-nous directement à {EMAIL}.
                  </p>
                )}
                {selected.size > 0 && (
                  <button
                    type="button"
                    className="fm-clear"
                    onClick={() => setSelected(new Map())}
                  >
                    Vider la sélection
                  </button>
                )}
              </div>
            </div>
        </div>
      </div>

      {selected.size > 0 && (
        <button type="button" className="fm-fab" onClick={scrollToDevis}>
          Ma demande de devis ({selected.size})
        </button>
      )}
    </section>
  );
}
