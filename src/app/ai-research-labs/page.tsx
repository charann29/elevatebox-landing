import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { LABS } from "@/lib/labs";
import { Header, Footer } from "@/components/site";
import { PageHero, Section } from "@/components/blocks";
import { LabsAuditForm } from "@/components/labs-audit-form";
import { JsonLd, ORG, breadcrumb, ld } from "@/lib/schema";

const PATH = "/ai-research-labs";
const TITLE = "AI Research & Labs: Acceptance Letter and Certificate";
const DESCRIPTION = `Send your team's project title and abstract. Our AI audit scores the idea against current market standards; ${LABS.passMark}% or more gets the acceptance letter and certificates free.`;

export const metadata: Metadata = pageMeta(`${TITLE} | ElevateBox`, DESCRIPTION, PATH);

// The nav's "Acceptance Letter" and "Certificate Application" links land on these two cards.
const OFFERS = [
  { id: "acceptance-letter", t: "Acceptance letter", d: "One letter for your team, naming every member and your project, on ElevateBox letterhead with a reference number." },
  { id: "certificate", t: "Certificate", d: "A certificate of merit for each member, with the project title and the audit score." },
];

const STEPS = [
  { t: "Send your idea", d: "Team members with email and WhatsApp, your project title and abstract." },
  { t: "AI audit", d: "Scored on market need, novelty, feasibility, fit with current technology, impact and clarity." },
  { t: "Result by email", d: `${LABS.passMark}% or more: letter and certificates free, as PDFs. Below that: feedback, and how to still get both.` },
];

export default function AiResearchLabsPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <JsonLd json={ld(ORG, breadcrumb([{ name: "AI Research & Labs", path: PATH }]))} />
        <PageHero
          eyebrow="AI Research & Labs"
          title="Get your acceptance letter and certificate"
          lead={`Send your team's project idea. We audit it against current market standards, and a score of ${LABS.passMark}% or more gets both free.`}
          crumbs={[{ label: "AI Research & Labs" }]}
        />

        <Section>
          <ul className="grid gap-5 sm:grid-cols-2">
            {OFFERS.map((o) => (
              <li key={o.id} id={o.id} className="scroll-mt-28 rounded-3xl bg-canvas p-7">
                <h2 className="text-xl font-bold text-ink">{o.t}</h2>
                <p className="mt-2 text-ink-2">{o.d}</p>
              </li>
            ))}
          </ul>
          <ol className="mt-10 grid gap-5 sm:grid-cols-3">
            {STEPS.map((s, i) => (
              <li key={s.t} className="flex gap-4">
                <span className="grid size-9 shrink-0 place-items-center rounded-full bg-navy text-sm font-bold text-white">{i + 1}</span>
                <span>
                  <b className="block font-semibold text-ink">{s.t}</b>
                  <span className="mt-1 block text-sm text-ink-3">{s.d}</span>
                </span>
              </li>
            ))}
          </ol>
        </Section>

        <Section id="apply" tinted eyebrow="Apply" title="Submit your project for audit">
          <div className="max-w-4xl">
            <LabsAuditForm />
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
