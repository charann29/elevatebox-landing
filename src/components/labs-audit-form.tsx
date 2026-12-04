"use client";

import { useRef, useState } from "react";
import { COMPANY } from "@/lib/company";
import { LABS, type LabsMember, type LabsResult } from "@/lib/labs";

// AI Research & Labs application: team, title and abstract go to /api/labs/audit, which audits the
// idea with Gemini and emails the team. The result shows here as well.

const blank = (): LabsMember => ({ name: "", email: "", whatsapp: "" });
const input = "mt-1.5 w-full rounded-xl border border-black/10 bg-white px-4 py-3 text-sm text-ink outline-none focus:border-navy";
const label = "text-sm font-medium text-ink";

export function LabsAuditForm() {
  const [members, setMembers] = useState<LabsMember[]>([blank()]);
  const [title, setTitle] = useState("");
  const [abstract, setAbstract] = useState("");
  const [file, setFile] = useState<File | null>(null);
  const fileInput = useRef<HTMLInputElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState("");
  const [result, setResult] = useState<LabsResult | null>(null);
  const top = useRef<HTMLDivElement>(null);

  const setMember = (i: number, k: keyof LabsMember, v: string) =>
    setMembers((ms) => ms.map((m, j) => (j === i ? { ...m, [k]: v } : m)));

  function pickFile(f: File | null) {
    setError("");
    if (f && f.size > LABS.fileMaxMB * 1024 * 1024) {
      setError(`The file must be under ${LABS.fileMaxMB} MB.`);
      f = null;
    }
    setFile(f);
    if (!f && fileInput.current) fileInput.current.value = "";
  }

  async function submit(e: React.FormEvent<HTMLFormElement>) {
    e.preventDefault();
    setBusy(true);
    setError("");
    try {
      const body = new FormData();
      body.set("members", JSON.stringify(members));
      body.set("title", title);
      body.set("abstract", abstract);
      body.set("company", String(new FormData(e.currentTarget).get("company") ?? ""));
      if (file) body.set("file", file);
      const res = await fetch("/api/labs/audit", { method: "POST", body });
      const data = await res.json().catch(() => ({}));
      if (!res.ok) throw new Error(data.error || "Something went wrong. Please try again.");
      setResult(data as LabsResult);
      top.current?.scrollIntoView({ behavior: "smooth", block: "start" });
    } catch (err) {
      setError(err instanceof Error ? err.message : "Something went wrong. Please try again.");
    } finally {
      setBusy(false);
    }
  }

  if (result) {
    return (
      <div ref={top} className="scroll-mt-28">
        <Result r={result} />
      </div>
    );
  }

  return (
    <div ref={top} className="scroll-mt-28">
      <form onSubmit={submit} className="space-y-8">
        {/* Hidden from people; bots that fill every field get turned away. */}
        <input type="text" name="company" tabIndex={-1} autoComplete="off" aria-hidden className="hidden" />

        <fieldset>
          <legend className="text-lg font-semibold text-ink">Team members</legend>
          <p className="mt-1 text-sm text-ink-3">Names in English letters, exactly as they should appear on the certificates.</p>
          <div className="mt-4 space-y-4">
            {members.map((m, i) => (
              <div key={i} className="rounded-2xl border border-line bg-white p-4 sm:p-5">
                <div className="flex items-center justify-between">
                  <p className="text-sm font-semibold text-navy">{i === 0 ? "Member 1 (team lead)" : `Member ${i + 1}`}</p>
                  {i > 0 && (
                    <button type="button" onClick={() => setMembers((ms) => ms.filter((_, j) => j !== i))} className="text-sm font-medium text-ink-3 hover:text-navy">
                      Remove
                    </button>
                  )}
                </div>
                <div className="mt-3 grid gap-4 sm:grid-cols-3">
                  <label className={label}>
                    Full name<span className="text-navy"> *</span>
                    <input required maxLength={80} autoComplete="name" className={input} value={m.name} onChange={(e) => setMember(i, "name", e.target.value)} />
                  </label>
                  <label className={label}>
                    Email<span className="text-navy"> *</span>
                    <input required type="email" maxLength={120} autoComplete="email" className={input} value={m.email} onChange={(e) => setMember(i, "email", e.target.value)} />
                  </label>
                  <label className={label}>
                    WhatsApp number<span className="text-navy"> *</span>
                    <input required type="tel" maxLength={20} autoComplete="tel" placeholder="+91 98765 43210" className={input} value={m.whatsapp} onChange={(e) => setMember(i, "whatsapp", e.target.value)} />
                  </label>
                </div>
              </div>
            ))}
          </div>
          {members.length < LABS.maxMembers && (
            <button type="button" onClick={() => setMembers((ms) => [...ms, blank()])} className="mt-4 rounded-full border border-navy px-5 py-2.5 text-sm font-semibold text-navy hover:bg-sky">
              + Add team member
            </button>
          )}
        </fieldset>

        <fieldset className="space-y-4">
          <legend className="text-lg font-semibold text-ink">Your project</legend>
          <label className={`${label} block`}>
            Project title<span className="text-navy"> *</span>
            <input required minLength={5} maxLength={LABS.titleMax} className={input} value={title} onChange={(e) => setTitle(e.target.value)} />
          </label>
          <label className={`${label} block`}>
            Abstract{!file && <span className="text-navy"> *</span>}
            <span className="ml-2 font-normal text-ink-3">{file ? "optional with a file" : "type it, or upload it below"}</span>
            <textarea
              required={!file}
              rows={8}
              minLength={file ? undefined : LABS.abstractMin}
              maxLength={LABS.abstractMax}
              placeholder="The problem, who has it, how your project solves it, and what you expect to show at the end."
              className={input}
              value={abstract}
              onChange={(e) => setAbstract(e.target.value)}
            />
            <span className={`mt-1 block text-xs ${abstract.trim().length < LABS.abstractMin ? "text-ink-3" : "text-[#1a7f4b]"}`}>
              {`${abstract.trim().length} / ${LABS.abstractMax} characters${file ? "" : ` (at least ${LABS.abstractMin})`}`}
            </span>
          </label>

          <div>
            <p className={label}>Upload abstract or project document</p>
            <p className="mt-0.5 text-xs text-ink-3">{`PDF, Word (.docx), PowerPoint (.pptx), text or image. Up to ${LABS.fileMaxMB} MB; PDFs up to ${LABS.filePages} pages.`}</p>
            {file ? (
              <div className="mt-2 flex items-center justify-between gap-3 rounded-xl border border-line bg-white px-4 py-3 text-sm">
                <span className="min-w-0 truncate font-medium text-ink">{`${file.name} · ${(file.size / 1024 / 1024).toFixed(2)} MB`}</span>
                <button type="button" onClick={() => pickFile(null)} className="shrink-0 font-medium text-ink-3 hover:text-navy">
                  Remove
                </button>
              </div>
            ) : (
              <label
                onDragOver={(e) => e.preventDefault()}
                onDrop={(e) => { e.preventDefault(); pickFile(e.dataTransfer.files?.[0] ?? null); }}
                className="mt-2 flex cursor-pointer flex-col items-center justify-center gap-1 rounded-xl border-2 border-dashed border-line bg-white px-4 py-6 text-center text-sm text-ink-3 hover:border-navy hover:text-navy"
              >
                <span className="font-semibold text-navy">Choose a file</span>
                <span>or drop it here</span>
                <input
                  ref={fileInput}
                  type="file"
                  accept={LABS.fileAccept}
                  className="sr-only"
                  onChange={(e) => pickFile(e.target.files?.[0] ?? null)}
                />
              </label>
            )}
          </div>
        </fieldset>

        {error && <p role="alert" className="rounded-xl bg-[#fdecec] px-4 py-3 text-sm font-medium text-[#a11d1d]">{error}</p>}

        <div className="flex flex-wrap items-center gap-4">
          <button type="submit" disabled={busy} className="rounded-full bg-navy px-7 py-3.5 text-[15px] font-semibold text-white transition-colors hover:bg-deep disabled:cursor-wait disabled:opacity-70">
            {busy ? "Auditing your idea…" : "Submit for audit"}
          </button>
          <p className="text-sm text-ink-3" aria-live="polite">
            {busy ? "Checking your idea against current market standards. This takes up to a minute; keep this page open." : `Score ${LABS.passMark}% or more and both are free.`}
          </p>
        </div>
      </form>
    </div>
  );
}

function Result({ r }: { r: LabsResult }) {
  const wa = `https://wa.me/${COMPANY.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent(`Hi, my AI Research & Labs reference is ${r.ref}`)}`;
  return (
    <div className="rounded-3xl bg-white p-6 ring-1 ring-black/5 sm:p-8">
      <div className="flex flex-wrap items-center gap-6">
        <div className={`grid size-28 shrink-0 place-items-center rounded-full ${r.passed ? "bg-[#e9f8ef] text-[#1a7f4b]" : "bg-sky text-navy"}`}>
          <span className="text-4xl font-bold">{`${r.score}%`}</span>
        </div>
        <div className="min-w-0 flex-1">
          <p className="text-sm font-semibold text-ink-3">{`Reference ${r.ref}`}</p>
          <h3 className="mt-1 text-2xl font-bold text-ink">{r.passed ? "Accepted. Your letter and certificates are free." : `Below the ${LABS.passMark}% mark`}</h3>
          <p className="mt-2 text-ink-2">
            {r.emailed
              ? r.passed
                ? "We have emailed your acceptance letter and a certificate for each member to your team."
                : "We have emailed your team the feedback below and how you can still get the acceptance letter and certificate."
              : <>{"We could not email your team just now. Keep your reference number and "}<a href={wa} className="font-semibold text-navy underline">message us on WhatsApp</a>{"."}</>}
          </p>
        </div>
      </div>

      {r.summary && <p className="mt-6 text-ink-2">{r.summary}</p>}

      <ul className="mt-6 grid gap-3 sm:grid-cols-2">
        {r.criteria.map((c) => (
          <li key={c.key} className="rounded-2xl bg-canvas p-4">
            <div className="flex items-baseline justify-between gap-3 text-sm">
              <span className="font-semibold text-ink">{c.label}</span>
              <span className="text-ink-3">{`${c.score}/10 · weight ${c.weight}%`}</span>
            </div>
            <div className="mt-2 h-1.5 overflow-hidden rounded-full bg-line">
              <div className="h-full rounded-full bg-navy" style={{ width: `${c.score * 10}%` }} />
            </div>
            {c.reason && <p className="mt-2 text-xs text-ink-3">{c.reason}</p>}
          </li>
        ))}
      </ul>

      <div className="mt-6 grid gap-6 sm:grid-cols-2">
        {r.strengths.length > 0 && (
          <div>
            <p className="font-semibold text-ink">Strengths</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-2">{r.strengths.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        )}
        {r.improvements.length > 0 && (
          <div>
            <p className="font-semibold text-ink">To make it stronger</p>
            <ul className="mt-2 list-disc space-y-1 pl-5 text-sm text-ink-2">{r.improvements.map((s) => <li key={s}>{s}</li>)}</ul>
          </div>
        )}
      </div>
    </div>
  );
}
