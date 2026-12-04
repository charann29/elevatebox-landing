import { Resend } from "resend";
import { COMPANY } from "@/lib/company";
import { LABS, type LabsAudit, type LabsSubmission } from "@/lib/labs";
import type { LabsFile } from "@/lib/labs-file";
import { acceptanceLetter, certificate, labsDate, pdfText } from "@/lib/labs-pdf";

// One email to the whole team (PDFs attached when they pass), and a copy of every submission to
// LABS_NOTIFY_EMAIL. ponytail: there is no database; that copy is the record of who applied.
// RESEND_API_KEY comes from the Resend integration on the Vercel project. The from-address domain
// must be verified in Resend.

const FROM = process.env.LABS_FROM_EMAIL || `${COMPANY.name} AI Research & Labs <labs@elevatebox.in>`;
const NOTIFY = process.env.LABS_NOTIFY_EMAIL || COMPANY.email;

const esc = (s: string) => s.replace(/[&<>"']/g, (c) => ({ "&": "&amp;", "<": "&lt;", ">": "&gt;", '"': "&quot;", "'": "&#39;" })[c]!);
const list = (items: string[]) =>
  items.length ? `<ul style="margin:8px 0 0;padding-left:20px">${items.map((i) => `<li style="margin:4px 0">${esc(i)}</li>`).join("")}</ul>` : "";
const p = (html: string) => `<p style="margin:0 0 14px">${html}</p>`;
const h = (t: string) => `<p style="margin:22px 0 4px;font-weight:700;color:#0b1b3f">${t}</p>`;

function shell(body: string) {
  return `<!doctype html><html><body style="margin:0;background:#f5f7fb;font-family:Arial,Helvetica,sans-serif;color:#0b1b3f;font-size:15px;line-height:1.6">
<div style="max-width:600px;margin:0 auto;padding:24px 16px">
<img src="${COMPANY.site}/email/logo-email.png" width="144" height="40" alt="${COMPANY.name}" style="display:block;margin:0 0 20px">
<div style="background:#fff;border-radius:16px;padding:28px">${body}</div>
<p style="margin:16px 4px 0;font-size:12px;color:#56617e">${esc(COMPANY.legal)} · ${esc(COMPANY.address)}<br>${COMPANY.email} · ${COMPANY.phone}</p>
</div></body></html>`;
}

const scoreBox = (a: LabsAudit) =>
  `<div style="margin:0 0 18px;padding:16px 20px;border-radius:12px;background:${a.passed ? "#e9f8ef" : "#eaf1ff"}">
<span style="font-size:32px;font-weight:700;color:#013186">${a.score}%</span>
<span style="margin-left:8px;color:#56617e">audit score · ${LABS.passMark}% needed for a free letter and certificate</span></div>`;

function passedEmail(sub: LabsSubmission, a: LabsAudit, ref: string) {
  return shell(
    `<h1 style="margin:0 0 14px;font-size:22px">Congratulations, your project is accepted</h1>` +
      scoreBox(a) +
      p(`Your project <b>${esc(sub.title)}</b> has been accepted into ${COMPANY.name} AI Research &amp; Labs.`) +
      p(`Attached, free of charge: your team's <b>acceptance letter</b> and a <b>certificate</b> for each member. Reference: <b>${ref}</b>.`) +
      (a.summary ? h("What our audit found") + p(esc(a.summary)) : "") +
      (a.strengths.length ? h("Strengths") + list(a.strengths) : "") +
      (a.improvements.length ? h("To make it stronger") + list(a.improvements) : "") +
      `<p style="margin:22px 0 0">Reply to this email with any questions.<br>${COMPANY.name} AI Research &amp; Labs</p>`,
  );
}

function belowEmail(sub: LabsSubmission, a: LabsAudit, ref: string) {
  const { price, payLink } = LABS.paidOffer;
  const offer =
    price && payLink
      ? p(`You can still get the <b>acceptance letter and certificates</b> for your team for <b>${esc(price)}</b>. <a href="${esc(payLink)}" style="color:#013186;font-weight:700">Pay here</a> and quote reference <b>${ref}</b>; we then email both to your team.`)
      : p(`You can still get the <b>acceptance letter and certificates</b> for your team for a fee. Reply to this email with reference <b>${ref}</b> and we will send you the fee and how to pay.`);
  return shell(
    `<h1 style="margin:0 0 14px;font-size:22px">Your AI Research &amp; Labs audit result</h1>` +
      scoreBox(a) +
      p(`Thank you for submitting <b>${esc(sub.title)}</b>. Your idea scored ${a.score}%, below the ${LABS.passMark}% needed for a free acceptance letter and certificate.`) +
      (a.summary ? h("What our audit found") + p(esc(a.summary)) : "") +
      (a.improvements.length ? h("What would raise the score") + list(a.improvements) : "") +
      (a.strengths.length ? h("What already works") + list(a.strengths) : "") +
      h("Acceptance letter and certificate") +
      offer +
      `<p style="margin:22px 0 0">${COMPANY.name} AI Research &amp; Labs</p>`,
  );
}

function internalEmail(sub: LabsSubmission, a: LabsAudit, ref: string, teamSent: boolean, file?: LabsFile) {
  const rows = sub.members.map((m) => `<li>${esc(m.name)} · ${esc(m.email)} · <a href="https://wa.me/${m.whatsapp.replace(/\D/g, "")}">${esc(m.whatsapp)}</a></li>`).join("");
  return shell(
    `<h1 style="margin:0 0 10px;font-size:20px">${a.passed ? "Passed" : "Below pass mark"}: ${a.score}% · ${ref}</h1>` +
      p(teamSent ? "The team email was sent." : "<b>The team email failed to send.</b> Contact the team directly.") +
      h("Team") + `<ul style="margin:8px 0 0;padding-left:20px">${rows}</ul>` +
      h("Title") + p(esc(sub.title)) +
      h("Abstract") + p(sub.abstract ? esc(sub.abstract).replace(/\n/g, "<br>") : "(not typed)") +
      (file ? h("Uploaded file") + p(`${esc(file.name)} (attached)`) : "") +
      h("Audit runs") + p(`${a.runScores.join("%, ")}%. The middle score counts.`) +
      h("Scores") + list(a.criteria.map((c) => `${c.label} (${c.weight}%): ${c.score}/10. ${c.reason}`)) +
      (a.similar.length ? h("Similar existing work") + list(a.similar) : "") +
      (a.summary ? h("Summary") + p(esc(a.summary)) : ""),
  );
}

/** Sends the team's result email and the internal copy. Returns whether the team email went out. */
export async function sendLabsEmails(sub: LabsSubmission, a: LabsAudit, ref: string, file?: LabsFile): Promise<boolean> {
  if (!process.env.RESEND_API_KEY) {
    console.error("[labs] RESEND_API_KEY is not set; no email sent for", ref);
    return false;
  }
  const resend = new Resend(process.env.RESEND_API_KEY);
  const to = sub.members.map((m) => m.email);
  const doc = { ref, date: labsDate(), title: sub.title, score: a.score };

  let teamSent = false;
  try {
    const attachments = a.passed
      ? [
          { filename: `Acceptance Letter - ${ref}.pdf`, content: Buffer.from(await acceptanceLetter({ ...doc, names: sub.members.map((m) => m.name) })) },
          ...(await Promise.all(
            sub.members.map(async (m) => ({ filename: `Certificate - ${pdfText(m.name)}.pdf`, content: Buffer.from(await certificate({ ...doc, name: m.name })) })),
          )),
        ]
      : undefined;
    const { error } = await resend.emails.send({
      from: FROM,
      to,
      replyTo: COMPANY.email,
      subject: a.passed ? `Accepted: ${sub.title} (${a.score}%)` : `Your AI Research & Labs audit: ${a.score}%`,
      html: a.passed ? passedEmail(sub, a, ref) : belowEmail(sub, a, ref),
      attachments,
    });
    if (error) console.error("[labs] team email failed", ref, error);
    teamSent = !error;
  } catch (e) {
    console.error("[labs] team email failed", ref, e);
  }

  const { error } = await resend.emails
    .send({ from: FROM, to: NOTIFY, replyTo: to, subject: `[Labs] ${a.score}% ${a.passed ? "PASS" : "below"} · ${sub.title}`, html: internalEmail(sub, a, ref, teamSent, file), attachments: file ? [{ filename: file.name, content: file.data }] : undefined })
    .catch((e: unknown) => ({ error: e }));
  if (error) console.error("[labs] internal copy failed", ref, error);

  return teamSent;
}
