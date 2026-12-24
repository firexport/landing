import './index.css';

import React, { useState } from 'react';
import { CheckIcon, FoldersIcon, LayoutGridIcon, MinusIcon, type LucideIcon } from 'lucide-react';

import { cn } from '@/lib/utils';
import { fill, useLocale, useMessages } from '@/lib/i18n/react';
import { localizePath } from '@/lib/i18n/locale';
import type { Messages } from '@/lib/i18n/messages/en';
import { FREE_PLAN, PLAN_AUDIENCES, PRO_PLANS, type PlanAudience } from '@/data/config/pricingData';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import GithubIcon from '@/components/shared/GithubIcon';
import { GITHUB_URL, NEW_ISSUE_URL } from '@/data/config/github';
import { siteConfig } from '@/data/config/site';
import { webStoreUrl } from '@/data/config/webStore';
import { Button } from '@/components/shared/ui/button';
import { LandingFaqCollapsibleSection } from '@/components/landing/LandingFaqCollapsible';
import { FeatureExplorer } from '@/components/landing/console/FeatureExplorer';
import { HeroLayers } from '@/components/landing/console/HeroLayers';
import chrome from '@/assets/chrome.png';
import chromeWebStore from '@/assets/chrome_web_store.png';
import firebase from '@/assets/firebase.png';
import reddit from '@/assets/reddit.png';

// The home page: "The missing toolkit for the Firebase Console". Made to be skimmed, so every block is a picture or an
// icon with a few words, and one look runs through all of it: the same centred heading and the same console, drawn with
// components/landing/console/kit.tsx, Firexport's controls ringed in the primary colour (data/config/colors.js).
//
// Sections, in order: the hero (Built for Firebase, the title, one short line, the install and GitHub buttons, and the
// console with Firexport lifted off it as a layer — HeroLayers.tsx); #reviews (real quotes); #features (every place Firexport adds
// to, one console screen at a time, each feature's close-up card on demand — FeatureExplorer.tsx); #pricing; #compare
// (what Pro changes, at a glance); #faq; the closing button. Every feature Firexport adds is on it; Export is one among
// the rest, not the lead. It promises nothing that hasn't shipped. The header links to #features, #pricing and #faq.
// Every word is in lib/i18n/messages (home.*), except the quotes.

// Real quotes, left as written (in English, on every page): the reviewers' words, not ours. Add a new one only as its
// author wrote it, with where it was written.
const REVIEWS = [
  { source: 'store', text: "Thank you for creating this excellent extension, it's truly helpful!" },
  { source: 'store', text: 'Nice tool. Thank you!' },
  { source: 'reddit', text: "I think you're making a very useful extension 🫡 thanks." },
  { source: 'reddit', text: 'The concept is just plain awesome. I’m sure it will save me time down the road.' },
] as const;

/**
 * #compare's rows (words in `home.compare.rows`): the difference, then everything else. `free` and `pro` say what each
 * plan gets where the row has no words for it: true is a check, false a dash. The projects are the only difference
 * (`home.compare` in messages/en.ts).
 */
const COMPARE_ROWS: { key: keyof Messages['home']['compare']['rows']; icon: LucideIcon; free?: boolean; pro?: boolean }[] = [
  { key: 'projects', icon: FoldersIcon },
  { key: 'rest', icon: LayoutGridIcon, free: true, pro: true },
];

const SLATE_BAND = 'bg-slate-50 border-y border-slate-200/70';

export default function Page() {
  const m = useMessages();
  const locale = useLocale();
  const home = m.home;
  // A plain link (the shared Link draws site paths as nav links), in the page's language.
  const sitePath = (path: string) => localizePath(path, locale);
  const link = (href: string, text: string) => (
    <a href={href} className="underline underline-offset-2">{text}</a>
  );
  const outLink = (href: string, text: string) => (
    <a href={href} target="_blank" rel="noopener noreferrer" className="underline underline-offset-2">{text}</a>
  );
  const emailLink = link(`mailto:${siteConfig.supportEmail}`, siteConfig.supportEmail);

  const faqItems = (Object.keys(home.faq) as Array<keyof typeof home.faq>).map((key) => {
    if (key === 'data') {
      const data = home.faq.data;
      return {
        question: data.question,
        answer: <>{fill(data.answer, { link: link(sitePath(siteConfig.privacyPath), home.privacyLink) })}</>,
      };
    }

    if (key === 'openSource') {
      const openSource = home.faq.openSource;
      return { question: openSource.question, answer: <>{fill(openSource.answer, { github: outLink(GITHUB_URL, 'GitHub') })}</> };
    }

    if (key === 'feedback') {
      const feedback = home.faq.feedback;
      return {
        question: feedback.question,
        answer: (
          <>
            {fill(feedback.answer, { github: outLink(NEW_ISSUE_URL, 'GitHub'), email: emailLink })}
            <br />
            {fill(feedback.shipped, { changelog: link(sitePath(siteConfig.changelogPath), feedback.changelogLink) })}
          </>
        ),
      };
    }

    const entry = home.faq[key];
    return { question: entry.question, answer: <Lines lines={entry.lines} /> };
  });

  // Install, and the repository next to it: in the hero and in the closing section.
  const callToAction = (campaign: 'hero' | 'bottom') => (
    <div className="flex flex-wrap items-center justify-center gap-3">
      <Button size="xl" asChild>
        <a target="_blank" rel="noreferrer" href={webStoreUrl(campaign)}>
          <img src={chrome} alt="" className="mr-2 inline" width={18} height={18} />
          <span>{home.hero.cta}</span>
        </a>
      </Button>
      <Button size="xl" variant="outline" asChild>
        <a target="_blank" rel="noopener noreferrer" href={GITHUB_URL}>
          <GithubIcon className="mr-2 h-5 w-5" />
          <span>{home.hero.github}</span>
        </a>
      </Button>
    </div>
  );

  return (
    <>
      <Header />

      <main id="main">
        {/* overflow-x-clip: the glow behind the hero image reaches past a phone's edge. */}
        <section className="w-full overflow-x-clip px-6 pb-16 pt-6 lg:pb-20 lg:pt-10">
          <div className="container-wide mx-auto flex flex-col items-center gap-6 text-center">
            <span className="inline-flex items-center gap-1.5 rounded-full border border-slate-200 bg-white px-3 py-1 text-xs font-medium text-slate-600 shadow-sm sm:text-sm">
              {fill(home.hero.builtFor, {
                firebase: (
                  <span className="inline-flex items-center gap-1 font-semibold text-slate-800">
                    <img src={firebase} alt="" width={18} height={18} className="h-[18px] w-[18px]" />
                    Firebase
                  </span>
                ),
              })}
            </span>
            <h1 className="max-w-4xl text-4xl font-bold leading-[1.05] md:text-6xl lg:text-7xl">{home.hero.title}</h1>
            <p className="max-w-xl text-lg text-muted-foreground md:text-xl">{home.hero.description}</p>
            {callToAction('hero')}
            <div className="mt-10 w-full">
              <HeroLayers />
            </div>
          </div>
        </section>

        <section id="reviews" className="w-full scroll-mt-6 px-6 pb-16 pt-4 lg:pb-24">
          <div className="container-wide mx-auto flex flex-col items-center gap-10">
            <SectionTitle>{home.reviews.title}</SectionTitle>

            <ul className="grid w-full max-w-5xl gap-4 sm:grid-cols-2 lg:grid-cols-4">
              {REVIEWS.map(({ source, text }) => (
                <li key={text} className="flex flex-col justify-between gap-6 rounded-3xl bg-white p-6 ring-1 ring-slate-200">
                  <blockquote lang="en" className="text-base font-medium leading-relaxed text-slate-800">
                    “{text}”
                  </blockquote>
                  <span className="flex items-center gap-2 text-sm text-slate-500">
                    <img src={source === 'store' ? chromeWebStore : reddit} alt="" width={20} height={20} className="h-5 w-5" />
                    {source === 'store' ? home.reviews.storeReview : home.reviews.redditUser}
                  </span>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section id="features" className={cn('w-full scroll-mt-6 px-6 py-16 lg:py-24', SLATE_BAND)}>
          <div className="container-wide mx-auto flex flex-col gap-10">
            <SectionTitle>{home.features.title}</SectionTitle>

            <FeatureExplorer
              labels={{
                items: home.features.items,
                places: home.features.places,
                groupLabel: home.features.title,
                close: home.features.close,
              }}
            />
          </div>
        </section>

        <Pricing emailLink={emailLink} />

        <Compare />

        <LandingFaqCollapsibleSection
          id="faq"
          className="scroll-mt-6"
          titleComponent={<SectionTitle>{home.faqTitle}</SectionTitle>}
          faqItems={faqItems}
        />

        <section className={cn('w-full px-6 py-16 lg:py-20', SLATE_BAND)}>
          <div className="container-wide mx-auto flex flex-col items-center gap-5 text-center">
            <SectionTitle>{home.ctaTitle}</SectionTitle>
            <p className="text-lg text-muted-foreground">{home.ctaDescription}</p>
            {callToAction('bottom')}
          </div>
        </section>
      </main>

      <Footer />
    </>
  );
}

/** Every section's heading: one size, centred. */
function SectionTitle({ children }: { children: React.ReactNode }) {
  return <h2 className="mx-auto max-w-3xl text-center text-3xl font-semibold leading-tight md:text-5xl">{children}</h2>;
}

/**
 * #compare: Free and Pro side by side, only where they differ, then a row for everything else. The Pro column is tinted
 * all the way down, so the differences read at a glance.
 */
function Compare() {
  const home = useMessages().home;
  const compare = home.compare;

  const cell = (value: boolean | string, pro: boolean) =>
    typeof value === 'string' ? (
      value
    ) : value ? (
      <>
        <CheckIcon className={cn('mx-auto h-5 w-5', pro ? 'text-primary-600' : 'text-slate-500')} aria-hidden="true" />
        <span className="sr-only">{compare.included}</span>
      </>
    ) : (
      <>
        <MinusIcon className="mx-auto h-5 w-5 text-slate-300" aria-hidden="true" />
        <span className="sr-only">{compare.notIncluded}</span>
      </>
    );

  return (
    <section id="compare" className={cn('w-full scroll-mt-6 px-6 py-16 lg:py-24', SLATE_BAND)}>
      <div className="container-wide mx-auto flex flex-col items-center gap-10">
        <SectionTitle>{compare.title}</SectionTitle>

        <div className="w-full max-w-3xl overflow-hidden rounded-3xl bg-white ring-1 ring-slate-200">
          <table className="w-full table-fixed text-sm md:text-base">
            <thead>
              <tr>
                <td className="w-[44%] sm:w-1/2" />
                <th scope="col" className="px-2 pb-3 pt-5 text-center text-lg font-bold md:text-xl">
                  {home.pricing.free.name}
                </th>
                <th scope="col" className="bg-primary-100/40 px-2 pb-3 pt-5 text-center text-lg font-bold text-primary-700 md:text-xl">
                  {home.pricing.pro.name}
                </th>
              </tr>
            </thead>
            <tbody>
              {COMPARE_ROWS.map(({ key, icon: Icon, free, pro }) => {
                const row: { label: string; free?: string; pro?: string } = compare.rows[key];
                return (
                  <tr key={key} className="border-t border-slate-100">
                    <th scope="row" className="px-4 py-4 text-left font-medium sm:px-6">
                      <span className="flex items-center gap-3">
                        <Icon className="hidden h-5 w-5 shrink-0 text-slate-400 sm:block" aria-hidden="true" />
                        {/* firestore.indexes.json is one long word: on a phone it breaks rather than runs into Free. */}
                        <span className="min-w-0 [overflow-wrap:anywhere]">{row.label}</span>
                      </span>
                    </th>
                    <td className="px-2 py-4 text-center text-slate-600">{cell(row.free ?? free ?? false, false)}</td>
                    <td className="bg-primary-100/40 px-2 py-4 text-center font-semibold text-primary-700">
                      {cell(row.pro ?? pro ?? false, true)}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>
      </div>
    </section>
  );
}

/**
 * #pricing: Free and Pro, for one person or a team (data/config/pricingData.ts). The switch changes the Pro card; Free is
 * the same for both. Team Pro isn't on sale yet, so its button is off and says "Coming soon".
 */
function Pricing({ emailLink }: { emailLink: React.ReactNode }) {
  const pricing = useMessages().home.pricing;
  const [audience, setAudience] = useState<PlanAudience>(PLAN_AUDIENCES[0]);
  const pro = PRO_PLANS[audience];
  const onSale = pro.href !== null;

  return (
    <section id="pricing" className="w-full scroll-mt-6 px-6 py-16 lg:py-24">
      <div className="container-wide mx-auto flex flex-col items-center gap-8">
        <div className="flex flex-col items-center gap-3">
          <SectionTitle>{pricing.title}</SectionTitle>
          <p className="text-center text-lg text-muted-foreground">{pricing.subtitle}</p>
        </div>

        <div role="radiogroup" aria-label={pricing.audienceLabel} className="inline-flex rounded-full bg-white p-1 ring-1 ring-slate-200">
          {PLAN_AUDIENCES.map((option) => (
            <button
              key={option}
              type="button"
              role="radio"
              aria-checked={audience === option}
              onClick={() => setAudience(option)}
              className={cn(
                'rounded-full px-5 py-2 text-sm font-semibold transition-colors',
                audience === option ? 'bg-primary-500 text-white shadow-sm' : 'text-slate-600 hover:text-slate-900',
              )}
            >
              {pricing.audience[option]}
            </button>
          ))}
        </div>

        <div className="grid w-full max-w-4xl gap-6 md:grid-cols-2">
          <PlanCard
            name={pricing.free.name}
            price={FREE_PLAN.price}
            priceNote={pricing.free.priceNote}
            cta={
              <Button size="lg" variant="outline" className="w-full" asChild>
                <a target="_blank" rel="noreferrer" href={FREE_PLAN.href}>{pricing.free.cta}</a>
              </Button>
            }
          >
            {pricing.free.features.map((feature) => (
              <PlanLine key={feature}>{feature}</PlanLine>
            ))}
          </PlanCard>

          <PlanCard
            highlighted
            name={pricing.pro.name}
            badge={pricing.audience[audience]}
            price={pro.price}
            priceSuffix={pro.billing === 'per-member-month' ? pricing.pro.perMember : undefined}
            priceNote={pro.billing === 'once' ? pricing.pro.personalNote : undefined}
            cta={
              onSale ? (
                <Button size="lg" className="w-full" asChild>
                  <a target="_blank" rel="noreferrer" href={pro.href ?? undefined}>{pricing.pro.cta}</a>
                </Button>
              ) : (
                <Button size="lg" className="w-full" disabled>{pricing.comingSoon}</Button>
              )
            }
            footer={
              onSale ? null : <p className="mt-6 text-sm text-slate-600">{fill(pricing.pro.teamInterest, { email: emailLink })}</p>
            }
          >
            {(audience === 'team' ? pricing.pro.teamFeatures : pricing.pro.features).map((feature) => (
              <PlanLine key={feature} highlighted>{feature}</PlanLine>
            ))}
            {pro.refundable ? <PlanLine highlighted>{pricing.pro.refundPolicy}</PlanLine> : null}
            {pro.activationLimit ? (
              <PlanLine highlighted>{fill(pricing.pro.activateUpTo, { limit: String(pro.activationLimit) })}</PlanLine>
            ) : null}
          </PlanCard>
        </div>
      </div>
    </section>
  );
}

function PlanCard({
  name,
  badge,
  price,
  priceSuffix,
  priceNote,
  cta,
  footer,
  highlighted = false,
  children,
}: {
  name: string;
  badge?: string;
  price: string;
  priceSuffix?: string;
  priceNote?: string;
  cta: React.ReactNode;
  footer?: React.ReactNode;
  highlighted?: boolean;
  children: React.ReactNode;
}) {
  return (
    <div
      className={cn(
        'flex flex-col rounded-3xl bg-white p-8 xl:p-10',
        highlighted ? 'shadow-lg shadow-primary-500/10 ring-2 ring-primary-500' : 'ring-1 ring-slate-200',
      )}
    >
      <div className="flex items-center gap-3">
        <h3 className="text-2xl font-bold tracking-tight">{name}</h3>
        {badge ? (
          <span className="rounded-full bg-primary-100/60 px-2.5 py-0.5 text-xs font-semibold text-primary-800">{badge}</span>
        ) : null}
      </div>
      <p className="mt-6 flex items-baseline gap-x-2">
        <span className="text-4xl font-bold tracking-tight">{price}</span>
        {priceSuffix ? <span className="text-sm font-semibold text-slate-600">{priceSuffix}</span> : null}
      </p>
      {/* Always one line tall, so the two cards' buttons line up. */}
      <p className="mt-1 min-h-6 text-sm text-slate-600">{priceNote}</p>
      <div className="mt-6">{cta}</div>
      <ul className="mt-8 space-y-3 text-sm leading-6 text-slate-700">{children}</ul>
      {footer}
    </div>
  );
}

function PlanLine({ highlighted = false, children }: { highlighted?: boolean; children: React.ReactNode }) {
  return (
    <li className="flex gap-x-3">
      <CheckIcon className={cn('h-6 w-5 flex-none', highlighted ? 'text-primary-500' : 'text-slate-500')} aria-hidden="true" />
      <span>{children}</span>
    </li>
  );
}

/** Lines of an answer, one under the other. */
function Lines({ lines }: { lines: string[] }) {
  return (
    <>
      {lines.map((line, index) => (
        <React.Fragment key={index}>
          {index > 0 ? <br /> : null}
          {line}
        </React.Fragment>
      ))}
    </>
  );
}
