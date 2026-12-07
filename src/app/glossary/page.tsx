import type { Metadata } from "next";
import Link from "next/link";
import { pageMeta } from "@/lib/seo";
import { JsonLd, ORG, breadcrumb, ld } from "@/lib/schema";
import { Header, Footer } from "@/components/site";
import { PageHero, Section } from "@/components/blocks";
import { Updated } from "@/components/inner";

const TITLE = "Glossary: App, AI and Voice Agent Terms Explained";
const DESC = "Plain-English definitions of the app development, AI and voice calling terms we use: MVP, RAG, AI voice agent, DLT, WhatsApp Business API, CI/CD and more.";
export const metadata: Metadata = pageMeta(TITLE, DESC, "/glossary");

// Each definition is under 50 words so it can be quoted on its own.
const TERMS: { t: string; d: string; href?: string }[] = [
  { t: "MVP (minimum viable product)", d: "The smallest version of a product that real users can use and pay for, built to test whether the idea works before spending on the full build.", href: "/mvp-development-company-hyderabad" },
  { t: "Native app", d: "An app written for one platform in its own language: Swift for iOS, Kotlin for Android. It gets the best performance and full device access, at the cost of two codebases.", href: "/ios-app-development-company-hyderabad" },
  { t: "Cross-platform app", d: "One codebase that ships to both iOS and Android, usually with Flutter or React Native. It cuts build and maintenance cost for most business apps.", href: "/flutter-app-development-company-hyderabad" },
  { t: "SaaS (software as a service)", d: "Software customers use in a browser or app and pay for by subscription, instead of installing and owning it." },
  { t: "API", d: "A defined way for two pieces of software to talk to each other, such as an app asking a payment gateway to charge a card." },
  { t: "Backend", d: "The servers, database and business logic behind an app. Users never see it, but it stores data, runs payments and sends notifications." },
  { t: "CI/CD", d: "Continuous integration and delivery: every code change is tested and deployed automatically, so releases are small, frequent and safe." },
  { t: "LLM (large language model)", d: "An AI model trained on large amounts of text that can read, write and reason in natural language. GPT, Claude and Gemini are LLMs." },
  { t: "AI agent", d: "Software that uses an LLM to decide and take steps on its own, such as reading an email, checking a CRM and booking a meeting.", href: "/ai-development-company-hyderabad" },
  { t: "RAG (retrieval-augmented generation)", d: "A way to make an LLM answer from your own documents: relevant passages are fetched first and given to the model with the question." },
  { t: "Fine-tuning", d: "Further training an existing AI model on your own examples so it follows your format, tone or domain more reliably." },
  { t: "RL environment", d: "A sandbox where an AI agent attempts tasks and gets scored automatically, used to train and evaluate agents with reinforcement learning.", href: "/ai-training-data-rl-environments" },
  { t: "Eval (AI evaluation)", d: "A fixed set of tasks with known good answers or a grading rubric, used to measure how well an AI model or agent performs." },
  { t: "AI voice agent", d: "An AI that makes or answers phone calls and holds a spoken conversation: it listens, understands, replies in a natural voice and logs the outcome.", href: "/ai-voice-calling-agent-hyderabad" },
  { t: "Speech-to-text (STT)", d: "Converting spoken audio into written text. In a voice agent, it is how the AI hears the caller." },
  { t: "Text-to-speech (TTS)", d: "Converting written text into spoken audio. In a voice agent, it is how the AI talks back." },
  { t: "Latency (voice)", d: "The delay between a caller finishing a sentence and the AI starting its reply. Under about one second feels natural on a phone call." },
  { t: "DLT registration", d: "India's TRAI-mandated registration of businesses, headers and message templates on a Distributed Ledger Technology platform before sending commercial SMS or calls." },
  { t: "WhatsApp Business API", d: "Meta's official interface for businesses to send and receive WhatsApp messages from software, with approved templates, at scale.", href: "/blogs/whatsapp-business-api-india-small-business" },
  { t: "CRM", d: "Customer relationship management software that stores leads, customers and every interaction with them, so sales and support teams work from one record." },
  { t: "Lead qualification", d: "Checking whether a new lead fits, has budget and intent, and is ready to talk, before a salesperson spends time on them." },
  { t: "Fixed-price quotation", d: "A project price agreed before work starts for a defined scope, so the client knows the total cost up front." },
  { t: "Technical debt", d: "The future cost of shortcuts taken in code today. It shows up as slower changes and more bugs until it is paid down." },
];

export default function GlossaryPage() {
  return (
    <>
      <Header />
      <main className="flex-1">
        <JsonLd
          json={ld(
            ORG,
            {
              "@type": "DefinedTermSet",
              "@id": "https://elevatebox.in/glossary#terms",
              name: "ElevateBox glossary",
              url: "https://elevatebox.in/glossary",
              publisher: { "@id": ORG["@id"] },
              hasDefinedTerm: TERMS.map((x) => ({ "@type": "DefinedTerm", name: x.t, description: x.d })),
            },
            breadcrumb([{ name: "Glossary", path: "/glossary" }]),
          )}
        />
        <PageHero eyebrow="Glossary" title="App, AI and voice agent terms, explained" lead={DESC} crumbs={[{ label: "Glossary" }]} />
        <Section eyebrow="A to Z" title="Definitions">
          <Updated className="-mt-4 mb-8 text-sm text-ink-3" />
          <dl className="grid gap-5 md:grid-cols-2">
            {TERMS.map((x) => (
              <div key={x.t} id={x.t.toLowerCase().replace(/[^a-z0-9]+/g, "-")} className="rounded-2xl border border-black/5 bg-white p-6 shadow-sm">
                <dt className="font-semibold text-brand">{x.t}</dt>
                <dd className="mt-2 leading-relaxed text-ink-2">
                  {x.d}{" "}
                  {x.href && <Link href={x.href} className="font-semibold text-navy underline">Learn more</Link>}
                </dd>
              </div>
            ))}
          </dl>
        </Section>
      </main>
      <Footer />
    </>
  );
}
