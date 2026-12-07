import type { Metadata } from "next";
import { pageMeta } from "@/lib/seo";
import { JsonLd, ORG, breadcrumb, ld, webPage } from "@/lib/schema";
import Link from "next/link";
import { CATEGORIES, JOBS, POSTS } from "@/lib/content";
import { GLOBAL_PAGES } from "@/lib/global";
import { HYD_PAGES } from "@/lib/hyderabad";
import { Header, Footer } from "@/components/site";
import { PageHero, Section } from "@/components/blocks";

const META_TITLE = "Sitemap: Every Page on the ElevateBox Website";
const META_DESC = "Every page on elevatebox.in in one list: app, web and AI services, industries, technologies, locations, Hyderabad pages, blog posts, careers and policies.";
export const metadata: Metadata = pageMeta(META_TITLE, META_DESC, "/sitemap-page");

const PAGES = [
  { label: "Home", href: "/" },
  { label: "About Us", href: "/about" },
  { label: "Glossary", href: "/glossary" },
  { label: "Portfolio", href: "/portfolio" },
  { label: "Products", href: "/products" },
  { label: "Courses", href: "/courses" },
  { label: "Book a call", href: "/book" },
  { label: "Growth plans", href: "/proposals" },
  { label: "Careers", href: "/careers" },
  { label: "Blogs", href: "/blogs" },
  { label: "Contact Us", href: "/contact" },
  { label: "Privacy Policy", href: "/privacy-policy" },
  { label: "Terms & Conditions", href: "/terms-and-conditions" },
  { label: "Cancellation & Refund", href: "/cancellation-and-refund" },
];

function Col({
  title,
  links,
}: {
  title: string;
  links: { label: string; href: string }[];
}) {
  return (
    <div>
      <h2 className="text-sm font-semibold uppercase tracking-wide text-accent">
        {title}
      </h2>
      <ul className="mt-4 space-y-1.5">
        {links.map((l) => (
          <li key={l.href}>
            <Link
              href={l.href}
              className="text-sm text-ink-muted transition-colors hover:text-brand"
            >
              {l.label}
            </Link>
          </li>
        ))}
      </ul>
    </div>
  );
}

export default function SitemapPage() {
  const total =
    PAGES.length +
    CATEGORIES.length +
    CATEGORIES.reduce((n, c) => n + c.items.length, 0) +
    HYD_PAGES.length +
    GLOBAL_PAGES.length +
    POSTS.length +
    JOBS.length +
    1;

  return (
    <>
      <Header />
      <main className="flex-1">
        <JsonLd json={ld(ORG, webPage("WebPage", META_TITLE, META_DESC, "/sitemap-page"), breadcrumb([{ name: "Sitemap", path: "/sitemap-page" }]))} />
        <PageHero
          eyebrow="Sitemap"
          title="Every page on this site"
          lead={`${total} pages across services, technologies, industries, AI solutions, locations, articles, and open roles.`}
          crumbs={[{ label: "Sitemap" }]}
        />

        <Section>
          <div className="grid gap-10 sm:grid-cols-2 lg:grid-cols-3">
            <Col title="Pages" links={PAGES} />
            {CATEGORIES.map((c) => (
              <Col
                key={c.key}
                title={c.label}
                links={[
                  { label: `All ${c.label.toLowerCase()}`, href: c.base },
                  ...c.items.map((i) => ({
                    label: i.name,
                    href: `${c.base}/${i.slug}`,
                  })),
                ]}
              />
            ))}
            <Col title="In Hyderabad" links={HYD_PAGES.map((p) => ({ label: p.h1, href: p.path }))} />
            <Col title="Outside India" links={[{ label: "All countries", href: "/global" }, ...GLOBAL_PAGES.map((p) => ({ label: p.h1, href: p.path }))]} />
            <Col
              title="Careers"
              links={JOBS.map((j) => ({
                label: j.title,
                href: `/careers/${j.slug}`,
              }))}
            />
          </div>

          <div className="mt-12 border-t border-black/10 pt-10">
            <Col
              title="Articles"
              links={POSTS.map((p) => ({
                label: p.title,
                href: `/blogs/${p.slug}`,
              }))}
            />
          </div>
        </Section>
      </main>
      <Footer />
    </>
  );
}
