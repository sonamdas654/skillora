import type { Metadata } from "next";
import Link from "next/link";
import PageShell, { PageHero } from "@/components/PageShell";
import Reveal from "@/components/Reveal";
import Icon from "@/components/Icons";
import HeroStack from "@/components/ui/HeroStack";
import { Section, SectionHeading } from "@/components/Section";
import JsonLd from "@/components/JsonLd";
import { faqSchema, breadcrumbSchema } from "@/lib/schema";
import { serviceCategories } from "@/lib/services";
import { site, whatsappLink } from "@/lib/site";

/**
 * The local page. One, not twenty.
 *
 * Search Console shows this site ranking on page one for what it sells —
 * the restaurant cost guide averages position 4.9, the gym guide 6.0 — and
 * nothing at all for where it sells it. No page targeted Bhubaneswar, Cuttack
 * or Odisha, so "website development company in bhubaneswar", which is what a
 * customer forty minutes away actually types, had nothing to match.
 *
 * Deliberately a single page. The obvious move is twenty near-identical pages
 * with the city name swapped, and that is a doorway scheme: Google's own
 * guidance names it, and docs/02 ruled it out for this site before any of this
 * was built. A page earns a city by saying something true about working there.
 * This one does — GST and invoicing, Odia and Hindi, the payment habits, the
 * hosting question, who actually ends up owning the accounts — and the rest of
 * the state is served honestly by one page that says so, not by a template.
 */

const CITY = "Bhubaneswar";

export const metadata: Metadata = {
  alternates: { canonical: "/website-development-bhubaneswar" },
  title: `Website Development Company in ${CITY}, Odisha`,
  description:
    `Skilloura builds websites, apps and AI automation for businesses in ${CITY}, Cuttack and across Odisha. Written scope, fixed quote and exact dates before you pay anything.`,
};

const localFaqs = [
  {
    q: `Do you actually work with businesses in ${CITY}?`,
    a: `Yes — Skilloura is based in ${CITY} and most enquiries come from Odisha. The work itself is done remotely, which is how a ${CITY} shop and a client in another country get the same process and the same prices. If you would rather talk than type, WhatsApp is the fastest way to reach us.`,
  },
  {
    q: "Can we meet in person before starting?",
    a: "A call usually settles more than a meeting does, because the output is a written scope you can read at your own pace rather than notes from a conversation. For larger projects a meeting in Bhubaneswar can be arranged. Nothing is charged before you have approved the scope either way.",
  },
  {
    q: "Will the website be in Odia or Hindi?",
    a: "It can be. English is the default because that is what most visitors search in, but Odia and Hindi content can be added on the same pages or as separate sections. Tell us which languages your customers actually use and the scope will price it.",
  },
  {
    q: "How do payments work for a local business?",
    a: "UPI, bank transfer or card. A GST invoice is issued for every payment. Milestone-wise payment is available on larger projects, and nothing is charged until the written scope and the quotation have been agreed.",
  },
  {
    q: "Who owns the domain and hosting?",
    a: "You do. Accounts are registered in your name and handed over at the end with the source code and the assets. This matters more than it sounds: a website registered under someone else's account is a website you cannot move or update if the relationship ends.",
  },
  {
    q: "Do you only serve Bhubaneswar?",
    a: `No. Cuttack, Puri, Rourkela, Sambalpur and Berhampur are a short distance away and the work is remote regardless. Clients outside Odisha and outside India are served on exactly the same terms — ${site.serviceArea}.`,
  },
];

const localReasons = [
  {
    icon: "shield",
    title: "A written scope before any payment",
    body: "An itemised quotation, a timeline and a revision checklist, agreed in writing first. The commonest complaint about local web work is a price that moves after the work starts; this is the answer to it.",
  },
  {
    icon: "file",
    title: "GST invoice on every payment",
    body: "Proper invoicing for your books, with UPI, bank transfer or card. Milestone payments on larger projects.",
  },
  {
    icon: "check",
    title: "The accounts end up in your name",
    body: "Domain, hosting, analytics and the source code, all registered to you and handed over. Nothing stays locked to an agency login.",
  },
  {
    icon: "clock",
    title: "Replies within 24 hours",
    body: "Direct on WhatsApp and email. No ticket queue between you and the person doing the work.",
  },
];

export default function BhubaneswarPage() {
  const crumbs = [
    { name: "Home", path: "/" },
    { name: `Website Development in ${CITY}`, path: "/website-development-bhubaneswar" },
  ];

  // Real services, real prices, from the same source /services reads.
  const featured = ["website-development", "mobile-app-development", "ai-automation"]
    .map((slug) => serviceCategories.find((s) => s.slug === slug))
    .filter((s): s is NonNullable<typeof s> => Boolean(s));

  return (
    <PageShell>
      <JsonLd data={breadcrumbSchema(crumbs)} />
      <JsonLd data={faqSchema(localFaqs.map((f) => ({ q: f.q, a: f.a })))} />

      <PageHero
        crumbs={crumbs}
        eyebrow={`${CITY} · Odisha`}
        title={
          <>
            Website development in{" "}
            <span className="font-accent italic text-brand">{CITY}</span>
          </>
        }
        subtitle={`Websites, apps and AI automation for businesses in ${CITY}, Cuttack and across Odisha — built to a written scope, with a fixed quote and exact dates before you pay anything.`}
        actions={
          <>
            <Link
              href="/start-project"
              className="inline-flex min-h-12 items-center gap-2 rounded-pill bg-brand px-6 py-3.5 text-body-base font-semibold text-on-brand shadow-brand transition-colors hover:bg-brand-deep"
            >
              Get my written scope <Icon name="arrow" className="size-4" />
            </Link>
            <a
              href={whatsappLink(`Hi! I'm in ${CITY} and want to discuss a project.`)}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-12 items-center gap-2 rounded-pill border border-line-strong px-6 py-3.5 text-body-base font-semibold text-ink transition-colors hover:border-brand hover:text-brand"
            >
              Ask on WhatsApp
            </a>
          </>
        }
        aside={
          <HeroStack
            cards={featured.map((s) => ({
              icon: s.icon,
              title: s.name,
              body: `${s.outcome} From ${s.startingPrice}.`,
              href: `/services/${s.slug}`,
              cta: "See what's included",
            }))}
          />
        }
      />

      <Section className="border-b border-line">
        <Reveal>
          <SectionHeading
            eyebrow="Why local matters here"
            title={
              <>
                Same process for a shop in {CITY} and a client{" "}
                <span className="font-accent font-normal text-accent">anywhere else</span>
              </>
            }
            subtitle={`Skilloura is based in ${CITY}. The work is done remotely, which is exactly why a local business and an overseas one get the same scope, the same prices and the same handover — there is no "local rate" and no premium for being far away.`}
          />
        </Reveal>
        <div className="mt-12 grid gap-5 sm:grid-cols-2">
          {localReasons.map((r, i) => (
            <Reveal key={r.title} variant="lift" delay={Math.min(i * 0.06, 0.24)}>
              <div className="h-full rounded-card border border-line bg-surface p-6 shadow-e1">
                <span className="grid size-11 place-items-center rounded-chip bg-brand-soft text-brand">
                  <Icon name={r.icon} className="size-5" />
                </span>
                <h3 className="mt-5 font-display text-title-2 text-ink">{r.title}</h3>
                <p className="mt-2 text-body-sm text-ink-soft">{r.body}</p>
              </div>
            </Reveal>
          ))}
        </div>
      </Section>

      <Section className="bg-soft-panel border-b border-line">
        <Reveal>
          <SectionHeading
            eyebrow="Across Odisha"
            title={
              <>
                Not only{" "}
                <span className="font-accent font-normal text-accent">{CITY}</span>
              </>
            }
            subtitle="The work is remote, so distance inside the state changes nothing about the process or the price."
          />
        </Reveal>
        <Reveal>
          <div className="mt-10 flex flex-wrap gap-3">
            {["Bhubaneswar", "Cuttack", "Puri", "Rourkela", "Sambalpur", "Berhampur", "Balasore", "Angul"].map(
              (c) => (
                <span
                  key={c}
                  className="rounded-pill border border-line bg-surface px-5 py-2.5 text-body-sm font-medium text-ink"
                >
                  {c}
                </span>
              )
            )}
          </div>
          <p className="mt-6 max-w-2xl text-body-sm text-ink-soft">
            Deliberately one page rather than one per city. A separate page for each town would
            say the same thing eight times with the name swapped, which is the kind of page
            Google treats as a doorway — and it would tell you nothing true that this page does
            not already say.
          </p>
        </Reveal>
      </Section>

      <Section className="border-b border-line">
        <Reveal>
          <SectionHeading
            eyebrow="Questions"
            title={
              <>
                Asked by businesses{" "}
                <span className="font-accent font-normal text-accent">here</span>
              </>
            }
          />
        </Reveal>
        <div className="mx-auto mt-10 max-w-3xl divide-y divide-line border-y border-line">
          {localFaqs.map((f) => (
            <div key={f.q} className="py-6">
              <h3 className="font-display text-title-2 text-ink">{f.q}</h3>
              <p className="mt-2 text-body-base text-ink-soft">{f.a}</p>
            </div>
          ))}
        </div>
        <Reveal>
          <div className="mt-10 text-center">
            <Link
              href="/faq"
              className="tap-safe inline-flex items-center gap-2 text-body-sm font-semibold text-brand"
            >
              All questions <Icon name="arrow" className="size-4" />
            </Link>
          </div>
        </Reveal>
      </Section>
    </PageShell>
  );
}
