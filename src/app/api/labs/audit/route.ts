// AI Research & Labs: audit a team's project idea with Gemini, email the result, return it to the form.
import { randomBytes } from "node:crypto";
import { checkSubmission, type LabsResult } from "@/lib/labs";
import { auditIdea } from "@/lib/labs-audit";
import { sendLabsEmails } from "@/lib/labs-email";
import { readLabsFile, type LabsFile } from "@/lib/labs-file";

export const dynamic = "force-dynamic";
export const maxDuration = 120;

// ponytail: per-instance memory, so a rough brake on one network spamming the Gemini key, not a
// real limit. Colleges share IPs, hence the generous count. Vercel BotID is the next step up.
const WINDOW = 60 * 60 * 1000;
const PER_WINDOW = 10;
const hits = new Map<string, number[]>();
function limited(ip: string) {
  const now = Date.now();
  const recent = (hits.get(ip) ?? []).filter((t) => now - t < WINDOW);
  if (recent.length >= PER_WINDOW) return true;
  hits.set(ip, [...recent, now]);
  if (hits.size > 5000) hits.clear();
  return false;
}

const fail = (error: string, status: number) => Response.json({ error }, { status });

export async function POST(request: Request) {
  if (!process.env.GEMINI_API_KEY) return fail("The audit is not set up yet. Please try again later.", 503);

  // multipart/form-data: members (JSON), title, abstract, an optional file, and the bot trap.
  let form: FormData;
  let members: unknown;
  try {
    form = await request.formData();
    members = JSON.parse(String(form.get("members") ?? "[]"));
  } catch {
    return fail("Send the form again.", 400);
  }
  if (form.get("company")) return fail("Send the form again.", 400); // hidden field only bots fill

  const upload = form.get("file");
  const hasFile = upload instanceof File && upload.size > 0;
  const checked = checkSubmission({ members, title: form.get("title"), abstract: form.get("abstract") }, hasFile);
  if (!checked.ok) return fail(checked.error, 400);
  let file: LabsFile | undefined;
  if (hasFile) {
    const read = await readLabsFile(upload);
    if (!read.ok) return fail(read.error, 400);
    file = read.file;
  }

  const ip = request.headers.get("x-forwarded-for")?.split(",")[0]?.trim() || "local";
  if (process.env.NODE_ENV !== "development" && limited(ip)) return fail("Too many submissions from this network. Please try again in an hour.", 429);

  let audit;
  try {
    audit = await auditIdea(checked.data, file);
  } catch (e) {
    console.error("[labs] audit failed", e);
    return fail("The audit could not run just now. Please try again in a minute.", 502);
  }

  const d = new Date();
  const ref = `EBL-${d.getFullYear()}${String(d.getMonth() + 1).padStart(2, "0")}${String(d.getDate()).padStart(2, "0")}-${randomBytes(3).toString("hex").toUpperCase()}`;
  const emailed = await sendLabsEmails(checked.data, audit, ref, file);

  return Response.json({ ...audit, ref, emailed } satisfies LabsResult);
}
