import Image from "next/image";
import Link from "next/link";
import { CLIENTS, COMPANY, PROJECTS, VOICE_APP, VOICE_SEO, clientLogo } from "@/lib/content";
import { AREAS, VOICE_PILLAR, type HydPage } from "@/lib/hyderabad";
import { clustersOf } from "@/lib/global";
import { Header, Footer, PillCta } from "@/components/site";
import { Crumbs, DiscoveryOffer, Faq } from "@/components/blocks";
import { Updated } from "@/components/inner";
import { JsonLd, ORG, breadcrumb, faqPage, ld, service } from "@/lib/schema";

const COL = "mx-auto w-[min(1216px,100%-32px)]";
const WA = `https://wa.me/${COMPANY.whatsapp.replace(/\D/g, "")}`;

const PROOF = [
  { v: "380+", l: "Apps shipped" },
  { v: "< 6 hrs", l: "Bug response" },
  { v: "175+", l: "Organisations served" },
  { v: "8 lakh", l: "AI calls a day, at scale" },
];

function H2({ id, children, lead }: { id: string; children: React.ReactNode; lead?: string }) {
  return (
    <div className="max-w-3xl">
      <h2 id={id} className="text-3xl font-bold leading-[1.1] sm:text-4xl">
        {children}
      </h2>
      {lead && <p className="mt-4 text-base leading-relaxed text-ink-3 sm:text-lg">{lead}</p>}
    </div>
  );
}

function Band({ id, tint, children }: { id: string; tint?: boolean; children: React.ReactNode }) {
  return (
    <section aria-labelledby={id} className={tint ? "bg-canvas" : undefined}>
      <div className={`${COL} py-14 sm:py-20`}>{children}</div>
    </section>
  );
}

/** The row of related-page chips; also the pillar pages' link-down row to their cluster pages. */
export function RelatedLinks({ links }: { links: { label: string; href: string }[] }) {
  if (!links.length) return null;
  return (
    <section aria-label="Related pages">
      <ul className={`${COL} flex flex-wrap gap-2 py-12`}>
        {links.map((r) => (
          <li key={r.href}>
            <Link href={r.href} className="block rounded-full border border-line px-4 py-2 text-sm text-ink-2 hover:border-ink">
              {`${r.label} →`}
            </Link>
          </li>
        ))}
      </ul>
    </section>
  );
}

/** One Hyderabad landing page, laid out in the order the page-1 study recommends.
 *  With page.intl (lib/global.ts) it serves clients abroad: no prices, WhatsApp/email booking. */
export function HyderabadLanding({ page }: { page: HydPage }) {
  const cases = page.cases.slugs.map((s) => PROJECTS.find((p) => p.slug === s)!);
  const intl = page.intl;
  const book = intl ? `${WA}?text=${encodeURIComponent(`Hi, I'd like to book a call about ${page.serviceType.toLowerCase()} (${intl.country}).`)}` : undefined;
  const crumbs = intl ? [{ label: "Global", href: "/global" }, { label: page.h1 }] : [{ label: page.h1 }];
  const proof = intl ? PROOF.map((p) => (p.v === "8 lakh" ? { ...p, v: "800,000" } : p)) : PROOF;
  // Cluster pages link up to their pillar first; a pillar page links down to its clusters.
  const related = [...(page.pillar ? [page.pillar] : []), ...page.related.filter((r) => r.href !== page.pillar?.href), ...clustersOf(page.path)];
  return (
    <>
      <Header />
      <main className="flex-1">
        <JsonLd
          json={ld(
            ORG,
            {
              "@type": "ProfessionalService",
              "@id": `${COMPANY.site}${page.path}#business`,
              name: COMPANY.name,
              url: `${COMPANY.site}${page.path}`,
              telephone: COMPANY.phone,
              email: COMPANY.email,
              address: ORG.address,
              openingHours: "Mo-Sa 10:00-19:00",
              areaServed: intl
                ? [{ "@type": "Country", name: intl.country }]
                : (page.areas ?? ["Hyderabad", ...AREAS]).map((name) => ({ "@type": "Place", name })),
              parentOrganization: { "@id": ORG["@id"] },
            },
            {
              ...service(page.serviceType, page.description, page.path),
              serviceType: page.serviceType,
              ...(intl && { areaServed: [{ "@type": "Country", name: intl.country }] }),
            },
            breadcrumb([...(intl ? [{ name: "Global", path: "/global" }] : []), { name: page.h1, path: page.path }]),
            faqPage(page.faqs),
          )}
        />

        {/* ── First screen: the phrase, what is built, proof, and the way to start ── */}
        <section className="hero-3d overflow-hidden">
          <div className={`${COL} pb-14 pt-8 lg:pb-20 lg:pt-12`}>
            <Crumbs items={crumbs} />
            <h1 className="mt-8 max-w-4xl text-4xl font-[700] leading-[1.04] tracking-[-0.03em] text-white sm:text-6xl">{page.h1}</h1>
            <p className="mt-5 max-w-2xl text-lg leading-relaxed text-white/80">{page.sub}</p>
            <Updated className="mt-3 text-sm text-white/60" />
            <dl className="mt-9 grid max-w-3xl grid-cols-2 gap-3 sm:grid-cols-4">
              {proof.map((s) => (
                <div key={s.l} className="rounded-2xl border border-white/15 bg-white/10 p-4">
                  <dt className="sr-only">{s.l}</dt>
                  <dd>
                    <p className="whitespace-nowrap text-2xl font-semibold text-white">{s.v}</p>
                    <p className="mt-0.5 text-xs text-white/70">{s.l}</p>
                  </dd>
                </div>
              ))}
            </dl>
            <p className="mt-6 max-w-2xl text-sm text-white/75">
              Built by product people from Google and Y Combinator-backed startups.
            </p>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <PillCta href={book ?? page.guide?.call.href} className="justify-between sm:justify-start">{intl ? "Book a call" : page.guide ? page.guide.call.label : "Get a quote"}</PillCta>
              <a href={WA} className="rounded-full px-6 py-3 text-center text-sm font-semibold text-white ring-[1.5px] ring-inset ring-white/80 transition-colors hover:bg-white/10">
                Message us on WhatsApp
              </a>
              <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="text-center text-sm font-semibold text-white/80 hover:text-white">
                {COMPANY.phone}
              </a>
            </div>
            <p className="mt-3 text-xs text-white/65">We reply within one working day.</p>
          </div>
          <div className="border-t border-white/10 bg-white">
            <ul className={`${COL} flex flex-wrap items-center gap-x-8 gap-y-3 py-5`} aria-label="Clients">
              {CLIENTS.map((c) => (
                <li key={c} className="flex items-center gap-2 text-sm font-semibold text-ink-3">
                  <Image src={clientLogo(c)} alt="" width={120} height={100} className="size-7 rounded-full border border-line bg-white object-cover" />
                  {c}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <Band id="intro">
          <p id="intro" className="max-w-4xl font-display text-xl font-bold leading-snug text-ink sm:text-2xl">{page.intro}</p>
        </Band>

        <Band id="services" tint>
          <H2 id="services">{page.services.h2}</H2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.services.items.map((s) => (
              <li key={s.t}>
                <Link href={s.href} className="group block h-full rounded-3xl border border-line bg-white p-6 transition-colors hover:border-navy/30">
                  <h3 className="text-lg font-semibold group-hover:text-navy">{s.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-3">{s.d}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Band>

        <Band id="why">
          <H2 id="why">{page.why.h2}</H2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
            {page.why.points.map((w) => (
              <li key={w.t} className="rounded-3xl p-6 border border-line">
                <h3 className="text-lg font-bold">{w.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-3">{w.d}</p>
              </li>
            ))}
          </ul>
        </Band>

        <section aria-labelledby="ai" className="px-3 sm:px-5">
          <div className="light-glow relative mx-auto max-w-[96rem] overflow-hidden rounded-[2.5rem]">
            <div aria-hidden="true" className="light-grid absolute inset-0" />
            <div className={`${COL} relative py-14 sm:py-20`}>
              <div className="max-w-3xl">
                <h2 id="ai" className="text-3xl font-bold leading-[1.1] text-ink sm:text-4xl">{page.ai.h2}</h2>
                <p className="mt-4 text-base leading-relaxed text-ink-2 sm:text-lg">{page.ai.lead}</p>
              </div>
              <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-4">
                {page.ai.items.map((a) => (
                  <li key={a.t} className="rounded-3xl bg-white p-6 border border-line">
                    <h3 className="text-lg font-bold text-ink">{a.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-2">{a.d}</p>
                  </li>
                ))}
              </ul>
              <a href={VOICE_APP} className="mt-8 inline-flex items-center gap-2 rounded-full bg-live px-6 py-3 text-sm font-semibold text-amber-ink">
                <span aria-hidden="true" className="size-2 rounded-full bg-white" />
                Try Roopa, our AI voice agent
              </a>
              {!intl && <div className="mt-10 border-t border-brand/10 pt-8">
                <p className="text-sm font-semibold text-ink">AI voice agents in Hyderabad</p>
                <ul className="mt-3 flex flex-wrap gap-2">
                  {[VOICE_PILLAR, VOICE_SEO.hyderabad, VOICE_SEO.telugu, VOICE_SEO.realEstateHyd, VOICE_SEO.clinicsHyd, VOICE_SEO.coachingHyd, VOICE_SEO.loansHyd].filter((l) => l.href !== page.path).map((l) => (
                    <li key={l.href}>
                      <a href={l.href} className="block rounded-full bg-white px-3.5 py-1.5 text-xs text-ink-2 border border-line hover:bg-brand-wash hover:text-ink sm:text-sm">
                        {l.label}
                      </a>
                    </li>
                  ))}
                </ul>
              </div>}
            </div>
          </div>
        </section>

        <Band id="process">
          <H2 id="process">{page.process.h2}</H2>
          <ol className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.process.steps.map((s, k) => (
              <li key={s.t} className="rounded-3xl p-6 border border-line">
                <p className="flex items-center justify-between gap-3 text-sm">
                  <span className="font-display text-2xl font-bold text-electric">{String(k + 1).padStart(2, "0")}</span>
                  <span className="rounded-full bg-electric/10 px-3 py-1 text-xs font-semibold text-electric">{s.when}</span>
                </p>
                <h3 className="mt-4 text-lg font-bold">{s.t}</h3>
                <p className="mt-2 text-sm leading-relaxed text-ink-3">{s.d}</p>
              </li>
            ))}
          </ol>
          <p className="mt-6 text-sm text-ink-4">Typical durations for a first version. Your quotation fixes the real ones.</p>
        </Band>

        <Band id="stack" tint>
          <H2 id="stack">{page.stack.h2}</H2>
          <dl className="mt-10 grid gap-6 sm:grid-cols-2 lg:grid-cols-4">
            {page.stack.groups.map((g) => (
              <div key={g.t}>
                <dt className="text-sm font-semibold text-ink">{g.t}</dt>
                <dd className="mt-3 flex flex-wrap gap-2">
                  {g.items.map((i) => (
                    <span key={i} className="rounded-full bg-white px-3 py-1.5 text-sm text-ink-2 border border-line">{i}</span>
                  ))}
                </dd>
              </div>
            ))}
          </dl>
        </Band>

        <Band id="industries">
          <H2 id="industries">{page.industries.h2}</H2>
          <ul className="mt-10 grid gap-4 sm:grid-cols-2 lg:grid-cols-3">
            {page.industries.items.map((i) => (
              <li key={i.t}>
                <Link href={i.href} className="group block h-full rounded-3xl border border-line p-6 transition-colors hover:border-navy/30">
                  <h3 className="text-lg font-semibold group-hover:text-navy">{i.t}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-3">{i.d}</p>
                </Link>
              </li>
            ))}
          </ul>
        </Band>

        <Band id="cases" tint>
          <H2 id="cases">{page.cases.h2}</H2>
          <ul className="mt-10 grid gap-5 md:grid-cols-3">
            {cases.map((p) => (
              <li key={p.slug} className="overflow-hidden rounded-3xl bg-white border border-line">
                <div className="grid h-64 place-items-center overflow-hidden bg-brand-wash">
                  <Image
                    src={`/assets/real-${p.slug}.webp`}
                    alt={`${p.name} ${p.platforms.join(" and ")} app screens, built by ${COMPANY.name}`}
                    width={520}
                    height={1126}
                    className="mt-20 w-40 rounded-[1.4rem] ring-4 ring-black"
                  />
                </div>
                <div className="p-6">
                  <p className="text-xs font-semibold uppercase tracking-wider text-electric">{p.sector}</p>
                  <h3 className="mt-1 text-xl font-bold">{p.name}</h3>
                  <p className="mt-2 text-sm leading-relaxed text-ink-3">{p.summary}</p>
                  <p className="mt-3 text-xs text-ink-4">{`${p.platforms.join(" · ")} · live and maintained by us`}</p>
                </div>
              </li>
            ))}
          </ul>
          <Link href="/portfolio" className="mt-8 inline-block text-sm font-semibold text-ink hover:underline">
            See the full portfolio →
          </Link>
        </Band>

        {page.guide && (
          <Band id="pricing">
            <H2 id="pricing" lead={page.guide.pricing.lead}>
              {page.guide.pricing.h2}
            </H2>
            <div className="mt-10 overflow-hidden rounded-3xl border border-line">
              <table className="w-full text-left text-sm">
                <thead className="bg-canvas">
                  <tr>
                    <th className="p-4 font-semibold text-ink sm:p-5">Type of app</th>
                    <th className="hidden p-4 font-semibold text-ink sm:table-cell sm:p-5">Timeline</th>
                  </tr>
                </thead>
                <tbody>
                  {page.guide.pricing.tiers.map((t) => (
                    <tr key={t.t} className="border-t border-line">
                      <th scope="row" className="p-4 align-top sm:p-5">
                        <span className="font-semibold text-ink">{t.t}</span>
                        <span className="mt-1 block font-semibold text-electric sm:hidden">{t.time}</span>
                        <span className="mt-1 block font-normal text-ink-3">{t.d}</span>
                      </th>
                      <td className="hidden whitespace-nowrap p-4 align-top text-ink-2 sm:table-cell sm:p-5">{t.time}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <ul className="mt-6 grid gap-3 sm:grid-cols-2">
              {page.guide.pricing.notes.map((n) => (
                <li key={n} className="rounded-2xl bg-canvas p-4 text-sm leading-relaxed text-ink-2">{n}</li>
              ))}
            </ul>
          </Band>
        )}

        <Band id="cost" tint={!!page.guide}>
          <H2 id="cost" lead={page.cost.lead}>
            {page.cost.h2}
          </H2>
          <div className="mt-10 overflow-hidden rounded-3xl border border-line">
            <table className="w-full text-left text-sm">
              <thead className="bg-canvas">
                <tr>
                  <th className="p-4 font-semibold text-ink sm:p-5">What decides the cost</th>
                  <th className="p-4 font-semibold text-ink sm:p-5">What we ask</th>
                </tr>
              </thead>
              <tbody>
                {page.cost.drivers.map(([k, v]) => (
                  <tr key={k} className="border-t border-line">
                    <th scope="row" className="p-4 align-top font-semibold text-ink sm:p-5">{k}</th>
                    <td className="p-4 text-ink-3 sm:p-5">{v}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </Band>

        {page.guide && (
          <Band id="checklist">
            <H2 id="checklist" lead={page.guide.checklist.lead}>
              {page.guide.checklist.h2}
            </H2>
            <ol className="mt-10 grid gap-4 sm:grid-cols-2">
              {page.guide.checklist.items.map((c, k) => (
                <li key={c.t} className="flex gap-4 rounded-3xl border border-line p-6">
                  <span className="font-display text-2xl font-bold text-electric">{String(k + 1).padStart(2, "0")}</span>
                  <div>
                    <h3 className="text-lg font-bold">{c.t}</h3>
                    <p className="mt-2 text-sm leading-relaxed text-ink-3">{c.d}</p>
                  </div>
                </li>
              ))}
            </ol>
            <div className="mt-8 flex flex-col gap-3 sm:flex-row sm:items-center">
              <a href={page.guide.call.href} className="rounded-full bg-amber px-6 py-3.5 text-center text-sm font-semibold text-amber-ink transition-colors hover:bg-[#ffbf47]">
                {page.guide.call.label}
              </a>
              <Link href="/hire-mobile-app-developers-hyderabad" className="text-center text-sm font-semibold text-ink hover:underline">
                Hiring individual developers instead? Read how it works →
              </Link>
            </div>
            <p className="mt-3 text-sm text-ink-4">30 minutes on your idea, the right first version and a realistic budget.</p>
          </Band>
        )}

        <Band id="local" tint>
          <H2 id="local">{intl ? intl.local.h2 : "Based in Hyderabad"}</H2>
          <p className="mt-4 max-w-3xl leading-relaxed text-ink-3">
            {intl
              ? intl.local.body
              : `${COMPANY.name} (${COMPANY.legal}) works from ${COMPANY.address}, ${COMPANY.hours}. We meet clients in person across the city and work remotely with teams in India, the UAE, the UK, Europe and the US.`}
          </p>
          <p className="mt-6 text-sm font-semibold text-ink">{intl ? "Cities we work with" : "Areas we serve"}</p>
          <ul className="mt-3 flex flex-wrap gap-2">
            {(intl ? intl.local.chips : AREAS).map((a) => (
              <li key={a} className="rounded-full bg-white px-3.5 py-1.5 text-sm text-ink-2 border border-line">{a}</li>
            ))}
          </ul>
        </Band>

        <Band id="faq">
          <div className="grid gap-12 lg:grid-cols-[1fr_1.4fr]">
            <div className="lg:sticky lg:top-28 lg:self-start">
              <H2 id="faq">{`${page.h1.replace(intl ? / Company/ : / Company| in Hyderabad.*/g, "")} FAQs`}</H2>
              <p className="mt-5 text-ink-3">
                Something else?{" "}
                <a href={WA} className="font-semibold text-electric hover:underline">Ask us on WhatsApp</a>
                {` or call ${COMPANY.phone}.`}
              </p>
            </div>
            <Faq items={page.faqs} />
          </div>
        </Band>

        <section aria-labelledby="start" className="px-3 pb-6 sm:px-5">
          <div className="light-glow relative mx-auto max-w-[96rem] overflow-hidden rounded-[2.5rem]">
            <div aria-hidden="true" className="light-grid absolute inset-0" />
            <div className={`${COL} relative grid items-center gap-10 py-14 sm:py-20 lg:grid-cols-2`}>
              <div>
                <h2 id="start" className="text-3xl font-bold leading-[1.08] text-ink sm:text-5xl">Tell us what you need</h2>
                <p className="mt-4 max-w-lg leading-relaxed text-ink-2">
                  {intl
                    ? "Message us on WhatsApp or email with what you are building and two times that suit you. We confirm a call within one working day, then send a written quotation."
                    : "Message us on WhatsApp or call about what you are building. When you are ready, the requirement analysis turns it into a written quotation."}
                </p>
                <div className="mt-7 flex flex-col gap-3 sm:flex-row">
                  <a href={book ?? WA} className="rounded-full bg-[#ffb020] px-6 py-3 text-center text-sm font-semibold text-amber-ink">WhatsApp us</a>
                  <a href={`tel:${COMPANY.phone.replace(/\s/g, "")}`} className="rounded-full border border-brand/10 px-6 py-3 text-center text-sm font-semibold text-ink">
                    {`Call ${COMPANY.phone}`}
                  </a>
                </div>
              </div>
              {intl ? (
                <div className="rounded-3xl border border-line bg-white p-7 sm:p-10">
                  <p className="text-sm font-semibold text-navy">Book a call</p>
                  <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">Talk to the people who will build it</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ink-2">{`We work through your requirements with you, in your time zone, and follow up with a written quotation and timeline. ${COMPANY.phone} · ${COMPANY.email}`}</p>
                  <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                    <a href={book} className="rounded-full bg-amber px-6 py-3.5 text-center text-sm font-semibold text-amber-ink transition-colors hover:bg-[#ffbf47]">Book on WhatsApp</a>
                    <a href={`mailto:${COMPANY.email}?subject=${encodeURIComponent(`Call about ${page.h1}`)}`} className="rounded-full border border-line px-6 py-3.5 text-center text-sm font-semibold text-navy hover:border-navy/40">Email us</a>
                  </div>
                </div>
              ) : page.guide ? (
                // ponytail: guide pages show no prices (owner, Nov 2026), so the ₹499 call replaces the priced offer
                <div className="rounded-3xl border border-line bg-white p-7 sm:p-10">
                  <p className="text-sm font-semibold text-navy">30-minute strategy call</p>
                  <h3 className="mt-3 text-2xl font-semibold sm:text-3xl">Get an exact quote for your app</h3>
                  <p className="mt-4 text-sm leading-relaxed text-ink-2">Cost depends on scope. On a 30-minute call we go through your app with you and follow up with a written quotation and timeline.</p>
                  <a href={page.guide.call.href} className="mt-8 inline-block rounded-full bg-amber px-6 py-3.5 text-center text-sm font-semibold text-amber-ink transition-colors hover:bg-[#ffbf47]">{page.guide.call.label}</a>
                </div>
              ) : (
                <DiscoveryOffer />
              )}
            </div>
          </div>
        </section>

        <RelatedLinks links={related} />
      </main>
      <Footer />
    </>
  );
}
