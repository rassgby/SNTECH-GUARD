import { NextResponse } from "next/server";
import { clean, esc, getMailer, GOLD, GOLD_DARK, isEmail } from "@/lib/mail";

export const runtime = "nodejs";

export async function POST(req: Request) {
  let body: Record<string, unknown>;
  try {
    body = await req.json();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Champ piège anti-bot : un humain ne le remplit jamais.
  if (clean(body.website, 100)) return NextResponse.json({ ok: true });

  const name = clean(body.name, 120);
  const company = clean(body.company, 160);
  const email = clean(body.email, 160);
  const phone = clean(body.phone, 40);
  const selection = clean(body.selection, 4000);
  const message = clean(body.message, 4000);

  if (!name || !company || !email || !isEmail(email)) {
    return NextResponse.json({ error: "Champs obligatoires manquants ou invalides." }, { status: 400 });
  }

  const mailer = getMailer();
  if (!mailer) {
    console.error("[devis] SMTP_USER / SMTP_PASS non configurés.");
    return NextResponse.json({ error: "Service d'envoi non configuré." }, { status: 500 });
  }
  const { transporter, user, to } = mailer;

  const items = selection ? selection.split("\n").filter(Boolean) : [];

  const label = (t: string) =>
    `<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#9a9486;">${t}</p>`;

  // « SUTURA-01 — Cisco CCNA (80 h · 10 jours) » → pastille de référence + titre + durée
  const itemRows = items
    .map((raw) => {
      const [head, ...rest] = raw.split(" — ");
      const hasRef = rest.length > 0 && /^[A-Z][A-Z -]*-\d{2}$/.test(head);
      const detail = hasRef ? rest.join(" — ") : raw;
      const m = detail.match(/^(.*?)\s*\(([^()]*)\)\s*$/);
      const title = m ? m[1] : detail;
      const meta = m ? m[2] : "";
      return `
        <tr>
          <td style="padding:12px 14px;border-bottom:1px solid #f1ead6;">
            ${hasRef ? `<span style="display:inline-block;background:${GOLD};color:#ffffff;font-family:Menlo,Consolas,monospace;font-size:11px;font-weight:700;letter-spacing:.06em;padding:3px 9px;border-radius:5px;margin-right:10px;">${esc(head)}</span>` : ""}
            <span style="font-size:14.5px;font-weight:600;color:#111111;">${esc(title)}</span>
            ${meta ? `<div style="margin-top:4px;font-size:12.5px;color:#8a8473;">${esc(meta)}</div>` : ""}
          </td>
        </tr>`;
    })
    .join("");

  const html = `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f4f1ea;font-family:-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">Demande de devis de ${esc(name)} (${esc(company)}) — ${items.length} programme(s) sélectionné(s)</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1ea;padding:36px 14px;">
    <tr><td align="center">
      <table role="presentation" width="620" cellpadding="0" cellspacing="0" style="max-width:620px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 32px rgba(14,14,16,.10);">

        <!-- En-tête -->
        <tr><td style="background:#0e0e10;padding:34px 40px 30px;text-align:center;border-bottom:3px solid ${GOLD};">
          <p style="margin:0 0 10px;font-size:11px;letter-spacing:.28em;text-transform:uppercase;color:#8d8a80;">Nouvelle demande</p>
          <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:28px;letter-spacing:.1em;color:${GOLD};font-weight:700;">SNTECH GUARD</h1>
          <p style="margin:10px 0 0;font-size:12px;letter-spacing:.14em;color:#8d8a80;">CYBERSÉCURITÉ · AUDIT · FORMATION</p>
        </td></tr>

        <!-- Titre -->
        <tr><td style="padding:34px 40px 8px;text-align:center;">
          <span style="display:inline-block;background:#fbf5e3;color:${GOLD_DARK};border:1px solid #e7d49b;border-radius:999px;font-size:12px;font-weight:700;letter-spacing:.06em;padding:6px 18px;">Demande de devis · Formation</span>
          <h2 style="margin:18px 0 6px;font-family:Georgia,'Times New Roman',serif;font-size:24px;line-height:1.3;color:#111111;font-weight:600;">${esc(name)} souhaite recevoir un devis</h2>
          <p style="margin:0;font-size:14px;color:#6f6a5e;">${esc(company)}</p>
        </td></tr>

        <!-- Coordonnées -->
        <tr><td style="padding:26px 40px 0;">
          ${label("Coordonnées")}
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #efe8d3;border-radius:12px;overflow:hidden;">
            <tr style="background:#faf7f0;">
              <td style="padding:13px 18px;width:120px;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#9a9486;border-bottom:1px solid #efe8d3;">Nom</td>
              <td style="padding:13px 18px;font-size:15px;font-weight:600;color:#111111;border-bottom:1px solid #efe8d3;">${esc(name)}</td>
            </tr>
            <tr>
              <td style="padding:13px 18px;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#9a9486;border-bottom:1px solid #efe8d3;">Organisation</td>
              <td style="padding:13px 18px;font-size:15px;color:#111111;border-bottom:1px solid #efe8d3;">${esc(company)}</td>
            </tr>
            <tr style="background:#faf7f0;">
              <td style="padding:13px 18px;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#9a9486;border-bottom:1px solid #efe8d3;">Email</td>
              <td style="padding:13px 18px;font-size:15px;border-bottom:1px solid #efe8d3;"><a href="mailto:${esc(email)}" style="color:${GOLD_DARK};font-weight:600;text-decoration:none;">${esc(email)}</a></td>
            </tr>
            <tr>
              <td style="padding:13px 18px;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#9a9486;">Téléphone</td>
              <td style="padding:13px 18px;font-size:15px;color:#111111;">${phone ? `<a href="tel:${esc(phone.replace(/[^+\d]/g, ""))}" style="color:#111111;text-decoration:none;">${esc(phone)}</a>` : "—"}</td>
            </tr>
          </table>
        </td></tr>

        <!-- Programmes -->
        <tr><td style="padding:30px 40px 0;">
          ${label(`Programmes sélectionnés · ${items.length}`)}
          ${
            items.length
              ? `<table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #efe8d3;border-left:4px solid ${GOLD};border-radius:12px;overflow:hidden;background:#fffdf8;">${itemRows}</table>`
              : `<p style="margin:0;padding:14px 18px;font-size:14px;color:#6f6a5e;background:#faf7f0;border:1px dashed #e7d49b;border-radius:12px;">Aucun programme sélectionné — voir le besoin complémentaire ci-dessous.</p>`
          }
        </td></tr>

        <!-- Message -->
        <tr><td style="padding:30px 40px 0;">
          ${label("Besoin complémentaire")}
          <div style="background:#faf7f0;border:1px solid #efe8d3;border-radius:12px;padding:16px 18px;font-size:14.5px;line-height:1.7;color:#2a2a2e;white-space:pre-wrap;">${esc(message) || '<span style="color:#9a9486;">Non précisé</span>'}</div>
        </td></tr>

        <!-- Bouton -->
        <tr><td align="center" style="padding:34px 40px 38px;">
          <a href="mailto:${esc(email)}?subject=${encodeURIComponent("Votre demande de devis — SNTECH GUARD")}" style="display:inline-block;background:${GOLD};color:#ffffff;font-size:14px;font-weight:700;letter-spacing:.04em;text-decoration:none;padding:14px 34px;border-radius:999px;">Répondre à ${esc(name.split(" ")[0])}</a>
          <p style="margin:14px 0 0;font-size:12px;color:#9a9486;">Ou répondez simplement à cet e-mail : la réponse lui sera adressée.</p>
        </td></tr>

        <!-- Pied -->
        <tr><td style="background:#0e0e10;padding:22px 40px;text-align:center;">
          <p style="margin:0;font-size:12px;color:#8d8a80;line-height:1.7;">Message envoyé depuis le formulaire de devis du site<br><span style="color:${GOLD};">SNTECH GUARD SUARL</span> · Dakar, Sénégal</p>
        </td></tr>

      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const text = `Nouvelle demande de devis — Formation\n\nNom : ${name}\nEntreprise : ${company}\nEmail : ${email}\nTéléphone : ${phone || "—"}\n\nProgrammes sélectionnés :\n${selection || "Aucun"}\n\nBesoin complémentaire :\n${message || "Non précisé"}\n`;

  try {
    await transporter.sendMail({
      from: `"SNTECH GUARD — Site web" <${user}>`,
      to,
      replyTo: `"${name.replace(/["\r\n]/g, "")}" <${email}>`,
      subject: `[SNTECH GUARD] Demande de devis formation — ${company.replace(/[\r\n]/g, " ")}`,
      text,
      html,
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[devis] Échec d'envoi SMTP :", err);
    return NextResponse.json({ error: "Échec de l'envoi du message." }, { status: 502 });
  }
}
