import type { Metadata } from "next";
import { notFound } from "next/navigation";
import { COMPANY, OG_IMG } from "@/lib/content";
import { COMPANIES, planMetaTitle, planRobots, planTitle } from "@/lib/proposals";
import { CompanyPlan } from "@/components/company-plan";
import { Header, Footer } from "@/components/site";
import { CtaBand } from "@/components/blocks";
import { fitDesc } from "@/lib/seo";
import { JsonLd, ORG, breadcrumb, ld } from "@/lib/schema";

// ponytail: all ~4,800 plans prerender at build as static files. Rendering them on first
// visit (ISR) burned the Hobby ISR Writes quota: every deploy, crawlers re-wrote every page.
export const dynamicParams = false;
export function generateStaticParams() {
  return COMPANIES.map((c) => ({ slug: c.slug }));
}

const get = (slug: string) => COMPANIES.find((c) => c.slug === slug);
const title = planTitle;
const desc = (c: { name: string; city: string; industry: string }) =>
  `A 12-month growth plan for ${c.name}, a new ${c.industry.toLowerCase()} business in ${c.city}: tech, automation, strategy and Meta ads, with Month 6 and Month 12 numbers.`;

export async function generateMetadata({ params }: { params: Promise<{ slug: string }> }): Promise<Metadata> {
  const c = get((await params).slug);
  if (!c) return {};
  return {
    title: { absolute: planMetaTitle(c) },
    description: fitDesc(desc(c)),
    robots: planRobots(`/proposals/company/${c.slug}`),
    alternates: { canonical: `/proposals/company/${c.slug}` },
    openGraph: { images: [OG_IMG], title: planMetaTitle(c), description: fitDesc(desc(c)), type: "article" },
  };
}

export default async function CompanyPlanPage({ params }: { params: Promise<{ slug: string }> }) {
  const c = get((await params).slug);
  if (!c) notFound();
  const path = `/proposals/company/${c.slug}`;
  return (
    <>
      <Header />
      <main className="flex-1">
        <JsonLd
          json={ld(
            ORG,
            {
              "@type": "Article",
              headline: title(c),
              description: desc(c),
              mainEntityOfPage: `${COMPANY.site}${path}`,
              author: { "@id": ORG["@id"] },
              publisher: { "@id": ORG["@id"] },
              about: { "@type": "Organization", name: c.name, address: { "@type": "PostalAddress", addressLocality: c.city, addressRegion: "Telangana", addressCountry: "IN" } },
            },
            breadcrumb([{ name: "Growth plans", path: "/proposals" }, { name: c.name, path }]),
          )}
        />
        <CompanyPlan c={c} email={COMPANY.email} />
        <CtaBand />
      </main>
      <Footer />
    </>
  );
}
