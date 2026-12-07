import { FOUNDER, JsonLd, ORG, breadcrumb, ld } from "@/lib/schema";
import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import Image from "next/image";
import { CLIENTS, COMPANY } from "@/lib/content";
import { FOUNDER_BIO, LINKS, NUMBERS_AS_OF, NUMBERS_BASIS, PROFILE, TIMELINE } from "@/lib/profile";
import { Header, Footer } from "@/components/site";
import { PageHero, Section } from "@/components/blocks";

export const metadata: Metadata = pageMeta(
  "About ElevateBox: AI Build Firm, Hyderabad & Bengaluru",
  "ElevateBox is an AI build firm founded in 2022 in Hyderabad. AI products, apps, SaaS, WhatsApp automation and Roopa, a Telugu-first AI voice calling agent.",
  "/about",
);

const VALUES = [
  { t: "Say the inconvenient thing early", d: "If the scope is wrong, the timeline is unrealistic, or the feature will not work, we say so during discovery — not after invoicing the build." },
  { t: "You own everything", d: "Repository, cloud accounts, and credentials are in your name from the first commit. Leaving us should be easy. That keeps us honest." },
  { t: "Ship increments, not demos", d: "Every two weeks something goes to a real environment. Progress you can click on beats a status report." },
  { t: "Boring technology, deliberately", d: "We pick tools with a hiring pool and a support horizon. Novelty is spent once, on the part that actually differentiates you." },
  { t: "Instrument before launch", d: "Logging, tracing, and crash reporting go in before release. You cannot fix what you cannot see." },
  { t: "Write the trade-offs down", d: "Architecture decisions are recorded with the alternatives considered, so the next engineer knows why — including when that engineer is yours." },
];

export default function AboutPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <JsonLd json={ld(ORG, FOUNDER, { "@type": "AboutPage", "@id": "https://elevatebox.in/about#page", url: "https://elevatebox.in/about", name: "About ElevateBox", about: { "@id": ORG["@id"] }, mainEntity: { "@id": ORG["@id"] } }, breadcrumb([{ name: "About ElevateBox", path: "/about" }]))} />
        <PageHero
          eyebrow="Company profile"
          title="About ElevateBox"
          lead={PROFILE.summary}
          crumbs={[{ label: "About Us" }]}
        />

        <Section eyebrow="Facts" title="ElevateBox at a glance">
          <div className="grid gap-14 lg:grid-cols-2">
            <dl className="grid gap-5 text-ink-2">
              {[
                ["Company", `${COMPANY.name} (${COMPANY.legal})`],
                ["What it is", "An AI build firm"],
                ["Founded", `${PROFILE.founded}, Hyderabad`],
                ["Offices", PROFILE.locations],
                ["Founder & CEO", FOUNDER_BIO.name],
                ["Builds", PROFILE.services.join(", ")],
                ["Pricing", PROFILE.pricing],
                ["Own product", "Roopa, a Telugu-first AI voice calling agent (roopa.elevatebox.in)"],
                ["Clients include", CLIENTS.join(", ")],
                ["Contact", `${LINKS.founderEmail} · ${COMPANY.phone}`],
              ].map(([k, v]) => (
                <div key={k} className="border-b border-line pb-4">
                  <dt className="text-sm font-semibold text-navy">{k}</dt>
                  <dd className="mt-1 leading-relaxed">{v}</dd>
                </div>
              ))}
            </dl>
            <dl className="grid grid-cols-2 gap-8 self-start rounded-3xl bg-[#F8FAFC] p-8">
              {PROFILE.numbers.map((s) => (
                <div key={s.l}>
                  <dt className="text-3xl font-bold text-brand sm:text-4xl">{s.v}</dt>
                  <dd className="mt-1 text-sm leading-snug text-ink-muted">{s.l}</dd>
                </div>
              ))}
            </dl>
          </div>
        </Section>

        <Section id="numbers" tinted eyebrow="Our numbers" title="How we count our numbers">
          <p className="max-w-3xl leading-relaxed text-ink-2">
            Every figure on this site comes from ElevateBox&apos;s own records, as of {NUMBERS_AS_OF}. This is what each one counts.
          </p>
          <dl className="mt-8 grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {NUMBERS_BASIS.map((n) => (
              <div key={n.l} className="rounded-2xl bg-white p-6 shadow-sm">
                <dt className="font-semibold text-brand"><span className="text-2xl">{n.v}</span> {n.l}</dt>
                <dd className="mt-2 text-sm leading-relaxed text-ink-muted">{n.how}</dd>
              </div>
            ))}
          </dl>
        </Section>

        <Section eyebrow="What we do" title="What ElevateBox builds">
          <ul className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {PROFILE.services.map((s) => (
              <li key={s} className="rounded-2xl bg-white p-6 font-semibold text-brand shadow-sm">{s}</li>
            ))}
          </ul>
          <p className="mt-8 max-w-3xl leading-relaxed text-ink-2">{PROFILE.roopa}</p>
          <p className="mt-4 max-w-3xl leading-relaxed text-ink-2">
            ElevateBox also builds RL environments, evals and AI training data for AI labs and data companies.{" "}
            <Link href="/ai-training-data-rl-environments" className="font-semibold text-navy underline">How that works</Link>.
          </p>
        </Section>

        <Section id="founder" eyebrow="Founder" title={`${FOUNDER_BIO.name}, ${FOUNDER_BIO.role}`}>
          <div className="grid items-start gap-10 lg:grid-cols-[280px_1fr]">
            <Image src="/assets/founder.jpg" alt={FOUNDER_BIO.name} width={680} height={850} className="w-full max-w-[280px] rounded-3xl" />
            <div>
              <p className="leading-relaxed text-ink-2">
                {`${FOUNDER_BIO.name} founded ElevateBox in ${PROFILE.founded} and leads it as CEO.`}
              </p>
              <ul className="mt-5 grid gap-2.5 text-ink-2">
                {FOUNDER_BIO.facts.map((f) => (
                  <li key={f} className="flex gap-2.5"><span aria-hidden="true" className="mt-2 size-1.5 shrink-0 rounded-full bg-navy" />{f}</li>
                ))}
              </ul>
              <div className="mt-6 flex flex-wrap gap-3">
                <a href={LINKS.linkedinFounder} target="_blank" rel="noopener" className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-[#0A66C2]">LinkedIn</a>
                <a href={LINKS.topmate} target="_blank" rel="noopener" className="rounded-full border border-line px-4 py-2 text-sm font-semibold text-ink">1:1 call on Topmate</a>
              </div>
            </div>
          </div>
        </Section>

        <Section tinted eyebrow="Milestones" title="Timeline">
          <ol className="grid gap-4">
            {TIMELINE.map((t) => (
              <li key={t.what} className="grid gap-1 rounded-2xl bg-white p-6 shadow-sm sm:grid-cols-[160px_1fr] sm:gap-6">
                <span className="font-semibold text-navy">{t.when}</span>
                <span className="leading-relaxed text-ink-2">{t.what}</span>
              </li>
            ))}
          </ol>
        </Section>

        <Section eyebrow="Selected work" title="Selected work (anonymised)">
          <ul className="grid gap-5 sm:grid-cols-3">
            {PROFILE.work.map((w) => (
              <li key={w} className="rounded-2xl border border-black/5 bg-white p-6 leading-relaxed text-ink-2 shadow-sm">{w}</li>
            ))}
          </ul>
        </Section>

        <Section tinted eyebrow="Principles" title="How we work">
          <div className="grid gap-5 sm:grid-cols-2 lg:grid-cols-3">
            {VALUES.map((v) => (
              <div key={v.t} className="rounded-2xl bg-white p-7 shadow-sm">
                <h3 className="font-semibold text-brand">{v.t}</h3>
                <p className="mt-2.5 text-sm leading-relaxed text-ink-muted">
                  {v.d}
                </p>
              </div>
            ))}
          </div>
        </Section>

        <Section eyebrow="Work with us" title="How to work with ElevateBox">
          <ol className="grid gap-5 sm:grid-cols-3">
            <li className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-brand">1. Strategy call</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">A ₹499 strategy call to talk through the idea. <a className="font-semibold text-navy underline" href={LINKS.strategyCall}>Book it</a>.</p>
            </li>
            <li className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-brand">2. Project discovery</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">A discovery call that ends in a quotation. <a className="font-semibold text-navy underline" href={LINKS.discoveryCall}>Book discovery</a>.</p>
            </li>
            <li className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
              <h3 className="font-semibold text-brand">3. Build</h3>
              <p className="mt-2 text-sm leading-relaxed text-ink-muted">{PROFILE.pricing} Email <a className="font-semibold text-navy underline" href={`mailto:${LINKS.founderEmail}`}>{LINKS.founderEmail}</a>.</p>
            </li>
          </ol>
        </Section>
      </main>
      <Footer />
    </>
  );
}
