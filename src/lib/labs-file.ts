import JSZip from "jszip";
import mammoth from "mammoth";
import { PDFDocument } from "pdf-lib";
import { LABS } from "@/lib/labs";

// A team's uploaded abstract or project document. Gemini reads PDFs and images itself; Word,
// PowerPoint and text files are turned into text here first, since Gemini does not take them.

export type LabsFile = { name: string; mime: string; data: Buffer; text?: string };
type Read = { ok: true; file: LabsFile } | { ok: false; error: string };

const TYPES: Record<string, string> = {
  pdf: "application/pdf",
  png: "image/png",
  jpg: "image/jpeg",
  jpeg: "image/jpeg",
  webp: "image/webp",
  txt: "text/plain",
  md: "text/markdown",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  pptx: "application/vnd.openxmlformats-officedocument.presentationml.presentation",
};

const XML_ENTITIES: Record<string, string> = { "&amp;": "&", "&lt;": "<", "&gt;": ">", "&quot;": '"', "&apos;": "'" };

async function slidesText(data: Buffer) {
  const zip = await JSZip.loadAsync(data);
  const num = (n: string) => Number(n.match(/(\d+)\.xml$/)?.[1] ?? 0);
  const slides = Object.keys(zip.files).filter((n) => /^ppt\/slides\/slide\d+\.xml$/.test(n)).sort((a, b) => num(a) - num(b));
  const out: string[] = [];
  for (const n of slides) {
    const xml = await zip.file(n)!.async("string");
    const runs = [...xml.matchAll(/<a:t>([^<]*)<\/a:t>/g)].map((m) => m[1].replace(/&\w+;/g, (e) => XML_ENTITIES[e] ?? e));
    if (runs.length) out.push(`Slide ${num(n)}: ${runs.join(" ")}`);
  }
  return out.join("\n");
}

export async function readLabsFile(f: File): Promise<Read> {
  const ext = f.name.split(".").pop()?.toLowerCase() ?? "";
  const mime = TYPES[ext];
  if (!mime) {
    return {
      ok: false,
      error: ext === "doc" || ext === "ppt"
        ? "Save the file as PDF, .docx or .pptx and upload it again."
        : "Upload a PDF, Word (.docx), PowerPoint (.pptx), text or image file.",
    };
  }
  if (f.size > LABS.fileMaxMB * 1024 * 1024) return { ok: false, error: `The file must be under ${LABS.fileMaxMB} MB.` };
  if (f.size === 0) return { ok: false, error: "The uploaded file is empty." };

  const data = Buffer.from(await f.arrayBuffer());
  const name = f.name.replace(/[^\w .()-]/g, "_").slice(-100);

  if (ext === "pdf") {
    if (data.subarray(0, 5).toString("latin1") !== "%PDF-") return { ok: false, error: "That file is not a valid PDF." };
    // Page count is best effort: pdf-lib can't parse every PDF, and Gemini may still read it.
    const pages = await PDFDocument.load(data, { ignoreEncryption: true, updateMetadata: false }).then((d) => d.getPageCount(), () => 0);
    if (pages > LABS.filePages) return { ok: false, error: `The PDF has ${pages} pages. Upload your abstract or a summary of up to ${LABS.filePages} pages.` };
    return { ok: true, file: { name, mime, data } };
  }
  if (mime.startsWith("image/")) return { ok: true, file: { name, mime, data } };

  try {
    const raw = ext === "docx" ? (await mammoth.extractRawText({ buffer: data })).value : ext === "pptx" ? await slidesText(data) : data.toString("utf8");
    const text = raw.replace(/[ \t]+/g, " ").replace(/\n{3,}/g, "\n\n").trim();
    if (text.length < 50) return { ok: false, error: "We could not find enough text in that file. Upload it as a PDF instead." };
    return { ok: true, file: { name, mime, data, text: text.slice(0, 40_000) } };
  } catch {
    return { ok: false, error: "We could not open that file. Upload it as a PDF instead." };
  }
}
