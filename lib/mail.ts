import nodemailer from "nodemailer";

export const DEFAULT_TO = "contactservice@sntechguardcom.com";
export const GOLD = "#c9a14a";
export const GOLD_DARK = "#a47e29";

export const esc = (s: string) =>
  s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" }[c] as string));

export const clean = (v: unknown, max: number) => (typeof v === "string" ? v.trim().slice(0, max) : "");

export const isEmail = (v: string) => /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(v);

/** Transport SMTP Gmail ; renvoie null si SMTP_USER / SMTP_PASS sont absents. */
export function getMailer() {
  const user = process.env.SMTP_USER;
  const pass = process.env.SMTP_PASS;
  if (!user || !pass) return null;
  const port = Number(process.env.SMTP_PORT) || 465;
  return {
    user,
    to: process.env.DEVIS_TO || DEFAULT_TO,
    transporter: nodemailer.createTransport({
      host: process.env.SMTP_HOST || "smtp.gmail.com",
      port,
      secure: port === 465,
      auth: { user, pass },
    }),
  };
}
