import { NextResponse } from "next/server";
import { clean, esc, getMailer, GOLD, GOLD_DARK, isEmail } from "@/lib/mail";

export const runtime = "nodejs";

const MAX_CV_BYTES = 4 * 1024 * 1024;
const CV_TYPES: Record<string, string> = {
  "application/pdf": "pdf",
  "application/msword": "doc",
  "application/vnd.openxmlformats-officedocument.wordprocessingml.document": "docx",
};

export async function POST(req: Request) {
  let form: FormData;
  try {
    form = await req.formData();
  } catch {
    return NextResponse.json({ error: "Requête invalide." }, { status: 400 });
  }

  // Champ piège anti-bot : un humain ne le remplit jamais.
  if (clean(form.get("website"), 100)) return NextResponse.json({ ok: true });

  const name = clean(form.get("name"), 120);
  const email = clean(form.get("email"), 160);
  const phone = clean(form.get("phone"), 40);
  const role = clean(form.get("role"), 160);
  const message = clean(form.get("message"), 4000);

  if (!name || !email || !isEmail(email)) {
    return NextResponse.json({ error: "Champs obligatoires manquants ou invalides." }, { status: 400 });
  }

  let attachment: { filename: string; content: Buffer; contentType: string } | undefined;
  const cv = form.get("cv");
  if (cv instanceof File && cv.size > 0) {
    const ext = CV_TYPES[cv.type];
    if (!ext) return NextResponse.json({ error: "CV : formats acceptés PDF, DOC ou DOCX." }, { status: 400 });
    if (cv.size > MAX_CV_BYTES) return NextResponse.json({ error: "CV : 4 Mo maximum." }, { status: 400 });
    const base = name.normalize("NFD").replace(/[^\w]+/g, "_").replace(/^_+|_+$/g, "") || "candidat";
    attachment = {
      filename: `CV_${base}.${ext}`,
      content: Buffer.from(await cv.arrayBuffer()),
      contentType: cv.type,
    };
  }

  const mailer = getMailer();
  if (!mailer) {
    console.error("[candidature] SMTP_USER / SMTP_PASS non configurés.");
    return NextResponse.json({ error: "Service d'envoi non configuré." }, { status: 500 });
  }
  const { transporter, user, to } = mailer;

  const label = (t: string) =>
    `<p style="margin:0 0 6px;font-size:11px;font-weight:700;letter-spacing:.16em;text-transform:uppercase;color:#9a9486;">${t}</p>`;
  const row = (k: string, v: string, shaded: boolean, last = false) => `
    <tr${shaded ? ' style="background:#faf7f0;"' : ""}>
      <td style="padding:13px 18px;width:120px;font-size:11.5px;font-weight:700;letter-spacing:.08em;text-transform:uppercase;color:#9a9486;${last ? "" : "border-bottom:1px solid #efe8d3;"}">${k}</td>
      <td style="padding:13px 18px;font-size:15px;color:#111111;${last ? "" : "border-bottom:1px solid #efe8d3;"}">${v}</td>
    </tr>`;

  const html = `<!DOCTYPE html>
<html lang="fr">
<head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
<body style="margin:0;padding:0;background:#f4f1ea;font-family:-apple-system,'Segoe UI',Helvetica,Arial,sans-serif;">
  <div style="display:none;max-height:0;overflow:hidden;opacity:0;">Candidature de ${esc(name)}${role ? ` — ${esc(role)}` : ""}</div>
  <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="background:#f4f1ea;padding:36px 14px;">
    <tr><td align="center">
      <table role="presentation" width="620" cellpadding="0" cellspacing="0" style="max-width:620px;width:100%;background:#ffffff;border-radius:16px;overflow:hidden;box-shadow:0 8px 32px rgba(14,14,16,.10);">
        <tr><td style="background:#0e0e10;padding:34px 40px 30px;text-align:center;border-bottom:3px solid ${GOLD};">
          <p style="margin:0 0 10px;font-size:11px;letter-spacing:.28em;text-transform:uppercase;color:#8d8a80;">Nouvelle candidature</p>
          <h1 style="margin:0;font-family:Georgia,'Times New Roman',serif;font-size:28px;letter-spacing:.1em;color:${GOLD};font-weight:700;">SNTECH GUARD</h1>
          <p style="margin:10px 0 0;font-size:12px;letter-spacing:.14em;color:#8d8a80;">CYBERSÉCURITÉ · AUDIT · FORMATION</p>
        </td></tr>
        <tr><td style="padding:34px 40px 8px;text-align:center;">
          <span style="display:inline-block;background:#fbf5e3;color:${GOLD_DARK};border:1px solid #e7d49b;border-radius:999px;font-size:12px;font-weight:700;letter-spacing:.06em;padding:6px 18px;">Carrières · Rejoignez-nous</span>
          <h2 style="margin:18px 0 6px;font-family:Georgia,'Times New Roman',serif;font-size:24px;line-height:1.3;color:#111111;font-weight:600;">${esc(name)} souhaite rejoindre l'équipe</h2>
          ${role ? `<p style="margin:0;font-size:14px;color:#6f6a5e;">${esc(role)}</p>` : ""}
        </td></tr>
        <tr><td style="padding:26px 40px 0;">
          ${label("Coordonnées")}
          <table role="presentation" width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #efe8d3;border-radius:12px;overflow:hidden;">
            ${row("Nom", `<strong>${esc(name)}</strong>`, true)}
            ${row("Email", `<a href="mailto:${esc(email)}" style="color:${GOLD_DARK};font-weight:600;text-decoration:none;">${esc(email)}</a>`, false)}
            ${row("Téléphone", phone ? `<a href="tel:${esc(phone.replace(/[^+\d]/g, ""))}" style="color:#111111;text-decoration:none;">${esc(phone)}</a>` : "—", true)}
            ${row("Poste visé", role ? esc(role) : "Candidature spontanée", false)}
            ${row("CV", attachment ? `Joint à ce message (${esc(attachment.filename)})` : "Non joint", true, true)}
          </table>
        </td></tr>
        <tr><td style="padding:30px 40px 0;">
          ${label("Message")}
          <div style="background:#faf7f0;border:1px solid #efe8d3;border-radius:12px;padding:16px 18px;font-size:14.5px;line-height:1.7;color:#2a2a2e;white-space:pre-wrap;">${esc(message) || '<span style="color:#9a9486;">Non précisé</span>'}</div>
        </td></tr>
        <tr><td align="center" style="padding:34px 40px 38px;">
          <a href="mailto:${esc(email)}?subject=${encodeURIComponent("Votre candidature — SNTECH GUARD")}" style="display:inline-block;background:${GOLD};color:#ffffff;font-size:14px;font-weight:700;letter-spacing:.04em;text-decoration:none;padding:14px 34px;border-radius:999px;">Répondre à ${esc(name.split(" ")[0])}</a>
          <p style="margin:14px 0 0;font-size:12px;color:#9a9486;">Ou répondez simplement à cet e-mail : la réponse lui sera adressée.</p>
        </td></tr>
        <tr><td style="background:#0e0e10;padding:22px 40px;text-align:center;">
          <p style="margin:0;font-size:12px;color:#8d8a80;line-height:1.7;">Message envoyé depuis le formulaire « Rejoignez-nous » du site<br><span style="color:${GOLD};">SNTECH GUARD SUARL</span> · Dakar, Sénégal</p>
        </td></tr>
      </table>
    </td></tr>
  </table>
</body>
</html>`;

  const text = `Nouvelle candidature — SNTECH GUARD\n\nNom : ${name}\nEmail : ${email}\nTéléphone : ${phone || "—"}\nPoste visé : ${role || "Candidature spontanée"}\nCV : ${attachment ? attachment.filename + " (joint)" : "non joint"}\n\nMessage :\n${message || "Non précisé"}\n`;

  try {
    await transporter.sendMail({
      from: `"SNTECH GUARD — Site web" <${user}>`,
      to,
      replyTo: `"${name.replace(/["\r\n]/g, "")}" <${email}>`,
      subject: `[SNTECH GUARD] Candidature — ${(role || "spontanée").replace(/[\r\n]/g, " ")} — ${name.replace(/[\r\n]/g, " ")}`,
      text,
      html,
      attachments: attachment ? [attachment] : [],
    });
    return NextResponse.json({ ok: true });
  } catch (err) {
    console.error("[candidature] Échec d'envoi SMTP :", err);
    return NextResponse.json({ error: "Échec de l'envoi du message." }, { status: 502 });
  }
}
