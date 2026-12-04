// AI Research & Labs: a team sends its members, a project title and an abstract; Gemini audits the
// idea against the current market (src/lib/labs-audit.ts) and the score decides the email they get
// (src/lib/labs-email.ts). Shared by the form and the /api/labs/audit route.

export const LABS = {
  passMark: 70,
  maxMembers: 6,
  titleMax: 150,
  abstractMin: 150,
  abstractMax: 3000,
  // An abstract or project document can be uploaded instead of (or as well as) typing it. Vercel
  // caps a function request at 4.5 MB, so files stay under 4 MB.
  fileMaxMB: 4,
  filePages: 30,
  fileAccept: ".pdf,.docx,.pptx,.txt,.md,.png,.jpg,.jpeg,.webp",
  // Below the pass mark the team can still get the letter and certificate for a fee. Fill in both
  // to put the fee and payment link in that email; while either is empty, the email asks them to reply.
  paidOffer: { price: "", payLink: "" },
};

export type LabsMember = { name: string; email: string; whatsapp: string };
export type LabsSubmission = { members: LabsMember[]; title: string; abstract: string };

export type LabsCriterion = { key: string; label: string; weight: number; score: number; reason: string };
export type LabsAudit = {
  score: number;
  passed: boolean;
  summary: string;
  strengths: string[];
  improvements: string[];
  similar: string[];
  criteria: LabsCriterion[];
  /** Every run's score, lowest first; `score` is the middle one. */
  runScores: number[];
};
export type LabsResult = LabsAudit & { ref: string; emailed: boolean };

const EMAIL = /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/;
const str = (v: unknown) => (typeof v === "string" ? v.replace(/\s+/g, " ").trim() : "");

/** Checks and tidies a submission. Returns clean data, or the first problem in words the team can act on.
 * With an uploaded file the typed abstract is optional. */
export function checkSubmission(input: unknown, hasFile = false): { ok: true; data: LabsSubmission } | { ok: false; error: string } {
  const o = (input ?? {}) as Record<string, unknown>;
  const raw = Array.isArray(o.members) ? o.members : [];
  if (raw.length < 1) return { ok: false, error: "Add at least one team member." };
  if (raw.length > LABS.maxMembers) return { ok: false, error: `A team can have up to ${LABS.maxMembers} members.` };

  const members: LabsMember[] = [];
  for (const [i, m] of raw.entries()) {
    const r = (m ?? {}) as Record<string, unknown>;
    const n = `Member ${i + 1}`;
    const name = str(r.name);
    const email = str(r.email).toLowerCase();
    const digits = str(r.whatsapp).replace(/\D/g, "");
    // Certificates are drawn with standard PDF fonts, so names must be in English letters.
    if (name.length < 2 || name.length > 80 || !/^[A-Za-z][A-Za-z .'-]*$/.test(name)) {
      return { ok: false, error: `${n}: write the full name in English letters, as it should appear on the certificate.` };
    }
    if (!EMAIL.test(email) || email.length > 120) return { ok: false, error: `${n}: enter a valid email address.` };
    if (digits.length < 10 || digits.length > 15) return { ok: false, error: `${n}: enter a WhatsApp number with country code, or a 10-digit Indian number.` };
    members.push({ name, email, whatsapp: digits.length === 10 ? `+91${digits}` : `+${digits}` });
  }
  if (new Set(members.map((m) => m.email)).size !== members.length) {
    return { ok: false, error: "Each team member needs their own email address." };
  }

  const title = str(o.title);
  const abstract = typeof o.abstract === "string" ? o.abstract.trim() : "";
  if (title.length < 5 || title.length > LABS.titleMax) return { ok: false, error: `The project title must be 5 to ${LABS.titleMax} characters.` };
  if (!hasFile && !abstract) return { ok: false, error: "Type your abstract or upload it as a file." };
  if (abstract.length > LABS.abstractMax || (!hasFile && abstract.length < LABS.abstractMin)) {
    return { ok: false, error: `The abstract must be ${LABS.abstractMin} to ${LABS.abstractMax} characters (it is ${abstract.length}), or upload it as a file.` };
  }
  return { ok: true, data: { members, title, abstract } };
}
