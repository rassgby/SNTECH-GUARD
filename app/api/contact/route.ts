import { Resend } from "resend";
import { NextResponse } from "next/server";

const resend = new Resend(process.env.RESEND_API_KEY);

export async function POST(req: Request) {
  try {
    const { nom, email, telephone, objet, message } = await req.json();

    if (!nom || !email || !message) {
      return NextResponse.json({ error: "Champs obligatoires manquants." }, { status: 400 });
    }

    const { data, error } = await resend.emails.send({
      from: "onboarding@resend.dev",
      to: ["fdiomaye82@gmail.com"],
      subject: `[SNTECH GUARD] Nouvelle demande — ${objet || "Autre"}`,
      html: `
        <!DOCTYPE html>
        <html lang="fr">
        <head><meta charset="UTF-8"><meta name="viewport" content="width=device-width, initial-scale=1.0"></head>
        <body style="margin:0;padding:0;background:#f4f4f5;font-family:Arial,sans-serif;">
          <table width="100%" cellpadding="0" cellspacing="0" style="background:#f4f4f5;padding:40px 16px;">
            <tr><td align="center">
              <table width="600" cellpadding="0" cellspacing="0" style="max-width:600px;width:100%;background:#ffffff;border-radius:10px;overflow:hidden;box-shadow:0 2px 12px rgba(0,0,0,0.08);">

                <!-- Header -->
                <tr>
                  <td style="background:#111111;padding:28px 40px;text-align:center;">
                    <p style="margin:0 0 4px;font-size:11px;letter-spacing:0.2em;text-transform:uppercase;color:#888888;">Nouvelle demande</p>
                    <h1 style="margin:0;font-size:24px;color:#c9a84c;letter-spacing:0.06em;font-weight:700;">SNTECH GUARD</h1>
                  </td>
                </tr>

                <!-- Badge objet -->
                <tr>
                  <td style="padding:28px 40px 0;text-align:center;">
                    <span style="display:inline-block;background:#fff7e6;color:#b8860b;font-size:13px;font-weight:600;padding:6px 18px;border-radius:20px;border:1px solid #f0d080;letter-spacing:0.04em;">
                      ${objet || "Demande générale"}
                    </span>
                  </td>
                </tr>

                <!-- Infos contact -->
                <tr>
                  <td style="padding:28px 40px 0;">
                    <p style="margin:0 0 14px;font-size:11px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:#999999;">Coordonnées</p>
                    <table width="100%" cellpadding="0" cellspacing="0" style="border:1px solid #eeeeee;border-radius:8px;overflow:hidden;">
                      <tr style="background:#fafafa;">
                        <td style="padding:12px 18px;font-size:12px;color:#999;width:110px;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;border-bottom:1px solid #eeeeee;">Nom</td>
                        <td style="padding:12px 18px;font-size:15px;color:#111111;font-weight:600;border-bottom:1px solid #eeeeee;">${nom}</td>
                      </tr>
                      <tr>
                        <td style="padding:12px 18px;font-size:12px;color:#999;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;border-bottom:1px solid #eeeeee;">Email</td>
                        <td style="padding:12px 18px;font-size:15px;border-bottom:1px solid #eeeeee;"><a href="mailto:${email}" style="color:#c9a84c;text-decoration:none;font-weight:600;">${email}</a></td>
                      </tr>
                      <tr style="background:#fafafa;">
                        <td style="padding:12px 18px;font-size:12px;color:#999;font-weight:600;text-transform:uppercase;letter-spacing:0.08em;">Téléphone</td>
                        <td style="padding:12px 18px;font-size:15px;color:#111111;">${telephone || "—"}</td>
                      </tr>
                    </table>
                  </td>
                </tr>

                <!-- Message -->
                <tr>
                  <td style="padding:24px 40px 0;">
                    <p style="margin:0 0 14px;font-size:11px;font-weight:700;letter-spacing:0.15em;text-transform:uppercase;color:#999999;">Message</p>
                    <div style="background:#f9f9f9;border-left:4px solid #c9a84c;border-radius:0 6px 6px 0;padding:18px 20px;font-size:15px;line-height:1.75;color:#333333;white-space:pre-wrap;">${message}</div>
                  </td>
                </tr>

                <!-- Footer -->
                <tr>
                  <td style="padding:28px 40px 32px;text-align:center;border-top:1px solid #eeeeee;margin-top:28px;">
                    <p style="margin:28px 0 0;font-size:12px;color:#aaaaaa;">
                      Pour répondre, écrivez directement à <a href="mailto:${email}" style="color:#c9a84c;">${email}</a>
                    </p>
                    <p style="margin:6px 0 0;font-size:11px;color:#cccccc;">SNTECH GUARD · Cybersécurité</p>
                  </td>
                </tr>

              </table>
            </td></tr>
          </table>
        </body>
        </html>
      `,
    });

    if (error) {
      console.error("Resend API error:", JSON.stringify(error));
      return NextResponse.json({ error: error.message }, { status: 500 });
    }

    console.log("Email envoyé avec succès, id:", data?.id);
    return NextResponse.json({ success: true });
  } catch (err) {
    console.error("Resend error:", err);
    return NextResponse.json({ error: "Erreur lors de l'envoi." }, { status: 500 });
  }
}
