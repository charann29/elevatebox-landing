import { PDFDocument, StandardFonts, rgb, type PDFFont, type PDFImage, type PDFPage, type RGB } from "pdf-lib";
import { COMPANY } from "@/lib/company";
import { LABS } from "@/lib/labs";

// The acceptance letter (one per team) and certificates (one per member) for teams that pass the
// AI Research & Labs audit. Standard PDF fonts, so no font files ship with the function.

const NAVY = rgb(1 / 255, 49 / 255, 134 / 255); // --color-navy
const INK = rgb(11 / 255, 27 / 255, 63 / 255); // --color-ink
const MUTED = rgb(86 / 255, 97 / 255, 126 / 255); // --color-ink-3
const AMBER = rgb(1, 176 / 255, 32 / 255); // --color-amber

/** Standard PDF fonts only draw Latin-1: fold accents and smart punctuation, drop the rest. */
export const pdfText = (s: string) =>
  s
    .normalize("NFKD")
    .replace(/[̀-ͯ]/g, "")
    .replace(/[‘’]/g, "'")
    .replace(/[“”]/g, '"')
    .replace(/[–—]/g, "-")
    .replace(/[^\x20-\x7E]/g, "")
    .replace(/\s+/g, " ")
    .trim();

function wrap(text: string, font: PDFFont, size: number, width: number) {
  const lines: string[] = [];
  let line = "";
  for (const word of pdfText(text).split(" ")) {
    const next = line ? `${line} ${word}` : word;
    if (line && font.widthOfTextAtSize(next, size) > width) {
      lines.push(line);
      line = word;
    } else line = next;
  }
  if (line) lines.push(line);
  return lines;
}

function centered(page: PDFPage, text: string, y: number, font: PDFFont, size: number, color: RGB) {
  const t = pdfText(text);
  page.drawText(t, { x: (page.getWidth() - font.widthOfTextAtSize(t, size)) / 2, y, size, font, color });
}

// The site's email logo (navy on transparent). Fetched once per instance; a failed fetch draws the name instead.
let logoBytes: Uint8Array | undefined;
async function embedLogo(pdf: PDFDocument): Promise<PDFImage | null> {
  try {
    if (!logoBytes) {
      const r = await fetch(`${COMPANY.site}/email/logo-email.png`, { signal: AbortSignal.timeout(5000) });
      if (!r.ok) return null;
      logoBytes = new Uint8Array(await r.arrayBuffer());
    }
    return await pdf.embedPng(logoBytes);
  } catch {
    return null;
  }
}

export const labsDate = (d = new Date()) =>
  d.toLocaleDateString("en-IN", { day: "numeric", month: "long", year: "numeric", timeZone: "Asia/Kolkata" });

type Doc = { ref: string; date: string; title: string; score: number };

export async function acceptanceLetter({ ref, date, title, score, names }: Doc & { names: string[] }) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`Letter of Acceptance - ${pdfText(title)}`);
  pdf.setAuthor(`${COMPANY.name} AI Research & Labs`);
  const page = pdf.addPage([595.28, 841.89]);
  const [reg, bold, logo] = await Promise.all([pdf.embedFont(StandardFonts.Helvetica), pdf.embedFont(StandardFonts.HelveticaBold), embedLogo(pdf)]);
  const M = 56;
  const W = page.getWidth() - 2 * M;
  let y = page.getHeight() - M;

  // Header: logo left, programme, reference and date right.
  if (logo) page.drawImage(logo, { x: M, y: y - 40, width: 144, height: 40 });
  else page.drawText(COMPANY.name, { x: M, y: y - 28, size: 24, font: bold, color: NAVY });
  const right = (t: string, yy: number, f: PDFFont, s: number, c: RGB) =>
    page.drawText(t, { x: page.getWidth() - M - f.widthOfTextAtSize(t, s), y: yy, size: s, font: f, color: c });
  right("AI Research & Labs", y - 12, bold, 11, NAVY);
  right(`Ref: ${ref}`, y - 27, reg, 9, MUTED);
  right(date, y - 40, reg, 9, MUTED);
  y -= 58;
  page.drawLine({ start: { x: M, y }, end: { x: M + W, y }, thickness: 2, color: AMBER });

  y -= 48;
  page.drawText("Letter of Acceptance", { x: M, y, size: 24, font: bold, color: INK });

  y -= 36;
  page.drawText("To", { x: M, y, size: 11, font: bold, color: INK });
  for (const n of names) {
    y -= 16;
    page.drawText(pdfText(n), { x: M, y, size: 11, font: reg, color: INK });
  }

  y -= 28;
  page.drawText("Project", { x: M, y, size: 11, font: bold, color: INK });
  for (const l of wrap(title, bold, 13, W)) {
    y -= 18;
    page.drawText(l, { x: M, y, size: 13, font: bold, color: NAVY });
  }

  const paragraphs = [
    `We are pleased to inform you that your project has been accepted into the ${COMPANY.name} AI Research & Labs program.`,
    `Your project idea was audited against current market standards and scored ${score}%, above the ${LABS.passMark}% required for acceptance. This letter and your certificates are issued free of charge.`,
    `Please quote the reference number ${ref} in any correspondence with us about this project.`,
  ];
  y -= 14;
  for (const p of paragraphs) {
    y -= 12;
    for (const l of wrap(p, reg, 11, W)) {
      y -= 16;
      page.drawText(l, { x: M, y, size: 11, font: reg, color: INK });
    }
  }

  y -= 44;
  page.drawText("Congratulations,", { x: M, y, size: 11, font: reg, color: INK });
  y -= 30;
  page.drawText(`${COMPANY.name} AI Research & Labs`, { x: M, y, size: 12, font: bold, color: NAVY });
  y -= 15;
  page.drawText(COMPANY.legal, { x: M, y, size: 10, font: reg, color: MUTED });

  // Footer
  let fy = M + 14;
  page.drawLine({ start: { x: M, y: fy + 22 }, end: { x: M + W, y: fy + 22 }, thickness: 0.5, color: MUTED });
  for (const l of wrap(`${COMPANY.legal} - ${COMPANY.address}`, reg, 8, W)) {
    page.drawText(l, { x: M, y: fy, size: 8, font: reg, color: MUTED });
    fy -= 11;
  }
  page.drawText(`${COMPANY.email}  |  ${COMPANY.site.replace("https://", "")}`, { x: M, y: fy, size: 8, font: reg, color: MUTED });

  return pdf.save();
}

export async function certificate({ ref, date, title, score, name }: Doc & { name: string }) {
  const pdf = await PDFDocument.create();
  pdf.setTitle(`Certificate - ${pdfText(name)}`);
  pdf.setAuthor(`${COMPANY.name} AI Research & Labs`);
  const page = pdf.addPage([841.89, 595.28]);
  const [reg, bold, serif, logo] = await Promise.all([
    pdf.embedFont(StandardFonts.Helvetica),
    pdf.embedFont(StandardFonts.HelveticaBold),
    pdf.embedFont(StandardFonts.TimesRomanBoldItalic),
    embedLogo(pdf),
  ]);
  const w = page.getWidth();
  const h = page.getHeight();
  page.drawRectangle({ x: 20, y: 20, width: w - 40, height: h - 40, borderColor: NAVY, borderWidth: 4 });
  page.drawRectangle({ x: 32, y: 32, width: w - 64, height: h - 64, borderColor: AMBER, borderWidth: 1.2 });

  let y = h - 92;
  if (logo) page.drawImage(logo, { x: (w - 162) / 2, y, width: 162, height: 45 });
  else centered(page, COMPANY.name, y + 12, bold, 26, NAVY);

  y -= 52;
  centered(page, "CERTIFICATE OF MERIT", y, bold, 30, NAVY);
  y -= 22;
  centered(page, "AI Research & Labs", y, reg, 13, MUTED);

  y -= 44;
  centered(page, "This certificate is awarded to", y, reg, 12, INK);
  y -= 46;
  centered(page, name, y, serif, 36, INK);
  page.drawLine({ start: { x: w / 2 - 190, y: y - 10 }, end: { x: w / 2 + 190, y: y - 10 }, thickness: 0.8, color: AMBER });

  y -= 38;
  centered(page, "for the project", y, reg, 12, INK);
  for (const l of wrap(`"${title}"`, bold, 16, w - 220).slice(0, 2)) {
    y -= 22;
    centered(page, l, y, bold, 16, NAVY);
  }
  y -= 8;
  for (const l of wrap(`which scored ${score}% in the ${COMPANY.name} AI Research & Labs audit of project ideas against current market standards.`, reg, 11, w - 220)) {
    y -= 18;
    centered(page, l, y, reg, 11, INK);
  }

  // Bottom row: date, reference, issuer.
  const by = 70;
  page.drawText(date, { x: 90, y: by + 14, size: 11, font: bold, color: INK });
  page.drawText("Date", { x: 90, y: by, size: 9, font: reg, color: MUTED });
  centered(page, ref, by + 14, bold, 11, INK);
  centered(page, "Reference", by, reg, 9, MUTED);
  const issuer = `${COMPANY.name} AI Research & Labs`;
  page.drawText(issuer, { x: w - 90 - bold.widthOfTextAtSize(issuer, 11), y: by + 14, size: 11, font: bold, color: INK });
  page.drawText(COMPANY.legal, { x: w - 90 - reg.widthOfTextAtSize(COMPANY.legal, 9), y: by, size: 9, font: reg, color: MUTED });

  return pdf.save();
}
