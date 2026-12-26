import { COMPANY } from "@/lib/content";
import { Header, Footer } from "@/components/site";
import { JsonLd, ORG, breadcrumb, faqPage, ld } from "@/lib/schema";
import { Crumbs, QuoteForm } from "@/components/blocks";
import { COL, FaqCards, Head } from "@/components/inner";

export const STORE_PATH = "/services/ecommerce-store-setup";

const WA = `https://wa.me/${COMPANY.whatsapp.replace(/\D/g, "")}?text=${encodeURIComponent("Hi ElevateBox, I want my online store built in 48 hours")}`;
const TEL = `tel:${COMPANY.phone.replace(/\s/g, "")}`;

// The package. Each part is one circle in the ring and one row in the list below it.
const PARTS: { t: string; d: string }[] = [
  { t: "Store design", d: "A home page and product pages made for your brand, built for the phone first." },
  { t: "Products loaded", d: "Your photos, prices, sizes and stock put in for you." },
  { t: "Payments and COD", d: "UPI, cards and cash on delivery. Money goes straight to your bank." },
  { t: "Shipping", d: "A courier partner connected, with rates and tracking messages." },
  { t: "WhatsApp automation", d: "Order confirmations, delivery updates and common answers go out by themselves." },
  { t: "AI calling", d: "An AI voice answers and makes calls in Telugu, Hindi and English." },
  { t: "Cart follow-up", d: "A shopper who leaves without paying gets a WhatsApp reminder, then a call." },
  { t: "Training", d: "A walkthrough recording so you can run orders and products from your phone." },
];

const STEPS: { t: string; d: string }[] = [
  { t: "You share", d: "Product photos, prices, your logo, a WhatsApp number, and your bank and identity papers." },
  { t: "We design", d: "Day one: your home page and product pages. You approve the look on a one-hour call." },
  { t: "We connect", d: "Day two: payments, shipping, WhatsApp, AI calling and cart follow-up. We place a test order." },
  { t: "You sell", d: "We hand over the store with a walkthrough. Share your link and take orders." },
];

const FOR: string[] = [
  "Instagram and WhatsApp sellers",
  "Home businesses: pickles, sarees, food",
  "Shops with regular customers",
  "Makers and manufacturers",
  "Sellers who want buyers abroad",
];

const PIECES: [string, string, string][] = [
  ["The store", "An agency or a freelancer", "Included"],
  ["WhatsApp automation", "A separate tool on a monthly plan", "Included"],
  ["AI calling", "Another tool, another setup", "Included"],
  ["Cart follow-up", "Another app to install and learn", "Included"],
  ["Time to get ready", "Two weeks or more at most agencies*", "48 hours"],
  ["When something breaks", "Four support teams", "One team, one number"],
];

export const STORE_FAQS: { q: string; a: string }[] = [
  {
    q: "Is the store really ready in 48 hours?",
    a: "Yes. The 48 hours start when we have your product photos, prices, logo, WhatsApp number, and bank and identity papers. In that time the store is built and tested. Online payments switch on when the payment company approves your account, usually in one to three working days. Automated calls start once the phone company registers your number, which can take one to two weeks.",
  },
  {
    q: "What does it cost?",
    a: "One set-up fee for the whole package. The platform and the payment company have their own charges, and we list them for you in writing before you pay us anything. Message us on WhatsApp for the price.",
  },
  {
    q: "Do I need a GST number to sell online?",
    a: "If you ship goods to customers in other states, yes, from the first order. If you sell only inside your own state and your sales are under the limit, you can start without it. Ask your accountant about your case. We tell you what papers are needed on the first call.",
  },
  {
    q: "I am not good with computers. Can I still run the store?",
    a: "Yes. We build everything. You get a walkthrough recording, and you can manage orders and products from your phone.",
  },
  {
    q: "I already sell on Instagram and WhatsApp. Why do I need a store?",
    a: "A store takes payment by itself, sends the order confirmation and follows up with people who did not finish paying. Your customers and their numbers stay with you, not with a marketplace.",
  },
  {
    q: "Which platform do you build on?",
    a: "We choose it with you on the first call, based on your products and budget. The store is in your name and you own it.",
  },
  {
    q: "Can I sell to customers in other countries?",
    a: "Yes. You need an import export code from the government and a payment option that accepts foreign cards. We tell you what is needed for your products before we start.",
  },
  {
    q: "What happens after the store is live?",
    a: "You get the walkthrough and the logins. What support costs after launch is given to you in writing before you pay the set-up fee.",
  },
];

const CTA =
  "inline-flex h-[52px] items-center justify-center rounded-full bg-amber px-[26px] text-base font-semibold text-amber-ink transition-colors hover:bg-[#ffbf47]";
const CTA_GHOST =
  "inline-flex h-[52px] items-center justify-center rounded-full px-[26px] text-base font-semibold text-white ring-[1.5px] ring-inset ring-white/80 transition-colors hover:bg-white/10";

/** The package as a ring: one centre circle, the parts around it. Positions are percentages, so it scales with its box. */
function Ring() {
  return (
    <div className="relative mx-auto aspect-square w-full max-w-[540px]" role="img" aria-label={`One package: ${PARTS.map((p) => p.t).join(", ")}`}>
      <div aria-hidden="true" className="absolute inset-[12%] rounded-full border-2 border-dashed border-white/25" />
      <div aria-hidden="true" className="absolute left-1/2 top-1/2 grid size-[36%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full bg-amber text-center text-amber-ink shadow-[0_0_0_10px_rgba(255,176,32,0.18)]">
        <span>
          <span className="block text-[11px] font-medium uppercase tracking-[0.08em] sm:text-xs">One package</span>
          <span className="block text-xl font-[700] leading-tight sm:text-3xl">48 hours</span>
          <span className="block text-[11px] font-medium sm:text-sm">One team</span>
        </span>
      </div>
      {PARTS.map((p, i) => {
        const a = (i / PARTS.length) * 2 * Math.PI - Math.PI / 2;
        return (
          <div
            key={p.t}
            aria-hidden="true"
            className="absolute grid size-[23%] -translate-x-1/2 -translate-y-1/2 place-items-center rounded-full border border-white/25 bg-white p-1 text-center text-[10px] font-semibold leading-tight text-navy shadow-[0_12px_30px_-12px_rgba(0,0,0,0.5)] sm:text-[13px]"
            style={{ left: `${50 + 38 * Math.cos(a)}%`, top: `${50 + 38 * Math.sin(a)}%` }}
          >
            {p.t}
          </div>
        );
      })}
    </div>
  );
}

export function EcommerceStorePage({ title, description }: { title: string; description: string }) {
  return (
    <>
      <Header />
      <main className="flex-1">
        <JsonLd
          json={ld(
            ORG,
            {
              "@type": "Service",
              name: title,
              description,
              serviceType: "E-commerce store setup",
              url: `${COMPANY.site}${STORE_PATH}`,
              provider: { "@id": ORG["@id"] },
              areaServed: { "@type": "Country", name: "India" },
            },
            breadcrumb([
              { name: "Services", path: "/services" },
              { name: "E-commerce Store Setup", path: STORE_PATH },
            ]),
            faqPage(STORE_FAQS),
          )}
        />

        <section className="hero-3d overflow-hidden">
          <div className={`${COL} grid items-center gap-10 pb-14 pt-7 lg:grid-cols-[1.05fr_1fr] lg:gap-14 lg:pb-20 lg:pt-12`}>
            <div className="min-w-0">
              <Crumbs items={[{ label: "Services", href: "/services" }, { label: "E-commerce Store Setup" }]} />
              <p className="mt-7 inline-block rounded-full border border-white/20 bg-white/10 px-3.5 py-1 text-xs font-medium text-white">
                Our goal for 2027: build more online stores than anyone in India
              </p>
              <h1 className="mt-5 text-[34px] font-[700] leading-[1.08] tracking-[-0.03em] text-white sm:text-5xl lg:text-[54px]">
                Your online store, built in 48 hours
              </h1>
              <p className="mt-5 max-w-xl text-lg leading-relaxed text-white/80">
                Store, payments, WhatsApp automation, AI calling and cart follow-up. One package, one team, one price. You send photos and prices. We do the rest.
              </p>
              <div className="mt-8 flex flex-col gap-3 sm:flex-row">
                <a href={WA} className={CTA}>Get my store on WhatsApp</a>
                <a href={TEL} className={CTA_GHOST}>{`Call ${COMPANY.phone}`}</a>
              </div>
              <p className="mt-6 max-w-xl text-sm leading-relaxed text-white/70">
                The 48 hours start when you share your products and papers. Payments and calls switch on when the bank and the phone company approve.
              </p>
            </div>
            <Ring />
          </div>
        </section>

        <section className="bg-white">
          <div className={`${COL} py-16 lg:py-24`}>
            <Head
              eyebrow="One package"
              title="Everything a selling store needs, in one go"
              lead="Most sellers buy these one by one, from different companies, over many weeks. We set up all eight together."
            />
            <ul className="mt-10 grid gap-x-8 gap-y-9 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
              {PARTS.map((p, i) => (
                <li key={p.t} className="flex flex-col items-center text-center">
                  <span aria-hidden="true" className="grid size-24 place-items-center rounded-full border-[6px] border-sky bg-navy text-3xl font-semibold text-white">
                    {i + 1}
                  </span>
                  <h3 className="mt-4 text-lg font-semibold text-ink">{p.t}</h3>
                  <p className="mt-1.5 max-w-[26ch] text-[15px] leading-relaxed text-ink-3">{p.d}</p>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-canvas">
          <div className={`${COL} py-16 lg:py-24`}>
            <Head eyebrow="The value" title="Buy it in pieces, or get it as one package" />
            <div className="mt-10 overflow-x-auto rounded-3xl border border-line bg-white lg:mt-12">
              <table className="w-full border-collapse text-left text-[13px] leading-snug sm:text-[15px]">
                <thead>
                  <tr className="text-ink">
                    <th scope="col" className="px-3 py-3.5 sm:py-4 font-semibold sm:px-7">What you need</th>
                    <th scope="col" className="px-3 py-3.5 sm:py-4 font-semibold sm:px-7">Piece by piece</th>
                    <th scope="col" className="bg-navy px-3 py-3.5 sm:py-4 font-semibold text-white sm:px-7">ElevateBox package</th>
                  </tr>
                </thead>
                <tbody>
                  {PIECES.map(([what, apart, us]) => (
                    <tr key={what} className="border-t border-line">
                      <th scope="row" className="px-3 py-3.5 sm:py-4 font-semibold text-ink sm:px-7">{what}</th>
                      <td className="px-3 py-3.5 sm:py-4 text-ink-3 sm:px-7">{apart}</td>
                      <td className="bg-sky px-3 py-3.5 sm:py-4 font-semibold text-navy sm:px-7">{us}</td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
            <p className="mt-4 text-sm text-ink-3">
              *We read 36 agency websites in December 2026. Fourteen state a delivery time. Nine of those say two weeks or more.
            </p>
          </div>
        </section>

        <section className="hero-3d bg-deep">
          <div className={`${COL} py-16 lg:py-24`}>
            <p className="text-sm font-semibold text-electric-2">How it works</p>
            <h2 className="mt-3 text-[30px] font-semibold leading-[1.1] text-white lg:text-[44px]">From photos to a selling store in four steps</h2>
            <ol className="mt-10 grid gap-9 sm:grid-cols-2 lg:mt-12 lg:grid-cols-4">
              {STEPS.map((s, i) => (
                <li key={s.t} className="flex flex-col items-center text-center">
                  <span aria-hidden="true" className="grid size-20 place-items-center rounded-full bg-amber text-2xl font-[700] text-amber-ink">{i + 1}</span>
                  <h3 className="mt-4 text-xl font-semibold text-white">{s.t}</h3>
                  <p className="mt-2 max-w-[28ch] text-[15px] leading-relaxed text-white/75">{s.d}</p>
                </li>
              ))}
            </ol>
          </div>
        </section>

        <section className="bg-white">
          <div className={`${COL} py-16 lg:py-24`}>
            <Head eyebrow="Who it is for" title="Made for people starting their first online store" />
            <ul className="mt-10 flex flex-wrap justify-center gap-5 lg:mt-12">
              {FOR.map((f) => (
                <li key={f} className="grid size-40 place-items-center rounded-full border border-line bg-canvas p-5 text-center text-[15px] font-semibold leading-snug text-ink sm:size-44">
                  {f}
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className="bg-canvas">
          <div className={`${COL} grid items-center gap-10 py-16 lg:grid-cols-[1fr_1.1fr] lg:gap-16 lg:py-24`}>
            <div className="mx-auto grid aspect-square w-full max-w-[420px] place-items-center rounded-full bg-navy p-10 text-center text-white shadow-[0_0_0_14px_var(--color-sky)]">
              <div>
                <p className="text-sm font-medium uppercase tracking-[0.08em] text-white/75">The offer</p>
                <p className="mt-2 text-4xl font-[700] leading-tight sm:text-5xl">One package</p>
                <p className="mt-1 text-xl font-semibold text-amber sm:text-2xl">One price. 48 hours.</p>
                <a href={WA} className={`${CTA} mt-6`}>Ask the price</a>
              </div>
            </div>
            <div>
              <h2 className="text-[30px] font-semibold leading-[1.15] text-ink lg:text-[40px]">What you get for one set-up fee</h2>
              <ul className="mt-6 grid gap-2.5 sm:grid-cols-2">
                {[...PARTS.map((p) => p.t), "The store in your name", "Your customers and their data stay with you"].map((t) => (
                  <li key={t} className="flex items-center gap-3 rounded-full border border-line bg-white px-4 py-2.5 text-[15px] font-medium text-ink">
                    <span aria-hidden="true" className="size-2.5 shrink-0 rounded-full bg-amber" />
                    {t}
                  </li>
                ))}
              </ul>
              <p className="mt-6 text-[15px] leading-relaxed text-ink-3">
                Platform and payment company charges are separate. We give them to you in writing before you pay us.
              </p>
            </div>
          </div>
        </section>

        <section className="bg-white">
          <div className={`${COL} py-16 lg:py-24`}>
            <Head eyebrow="FAQ" title="Questions sellers ask before they start" />
            <div className="mt-10 grid items-start gap-10 lg:mt-12 lg:grid-cols-[1.2fr_1fr] lg:gap-12">
              <FaqCards items={STORE_FAQS} />
              <div className="rounded-3xl border border-line bg-canvas p-5 sm:p-7 lg:sticky lg:top-28">
                <QuoteForm />
              </div>
            </div>
          </div>
        </section>

        <section className="bg-navy text-white">
          <div className={`${COL} flex flex-col items-start gap-7 py-14 lg:flex-row lg:items-center lg:justify-between lg:py-[72px]`}>
            <div>
              <h2 className="max-w-[22ch] text-[30px] font-semibold leading-[1.15] text-white lg:text-[40px]">Send us your products today. Your store is ready in 48 hours.</h2>
              <p className="mt-2.5 max-w-xl text-[17px] text-white/75">Store, payments, WhatsApp, AI calling and cart follow-up in one package.</p>
            </div>
            <div className="flex w-full shrink-0 flex-col gap-3 sm:w-auto sm:flex-row">
              <a href={WA} className={CTA}>Get my store on WhatsApp</a>
              <a href={TEL} className={CTA_GHOST}>Call us</a>
            </div>
          </div>
        </section>
      </main>
      <Footer />
    </>
  );
}
