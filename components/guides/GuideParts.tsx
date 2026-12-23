import React from 'react';

import Link from '@/components/shared/Link';
import { Button } from '@/components/shared/ui/button';
import { guideWebStoreUrl } from '@/data/config/webStore';
import { LOCALE_TAGS } from '@/lib/i18n/locale';
import { fill, useLocale, useMessages } from '@/lib/i18n/react';
import { formatDate } from '@/lib/utils';
import chrome from '@/assets/chrome.png';

// The pieces a guide's article is built from, in every language. Their labels come from the message tables
// (`guidePage`); what a guide says in them is the article's own.

/** The "Updated {date}. {disclosure}" line under the lead: the date in the page's language, then which
 *  method is Firexport's own. */
export function Updated({ date, children }: { date: string; children: React.ReactNode }) {
  const m = useMessages();
  const locale = useLocale();

  return (
    <p className="not-prose text-sm text-gray-500 dark:text-gray-400">
      {fill(m.guidePage.updated, { date: formatDate(date, LOCALE_TAGS[locale]) })} {children}
    </p>
  );
}

// The call to action after a guide's Firexport method. The link carries the guide's slug as its UTM
// campaign (see guideWebStoreUrl).
export function InstallCta({ slug, children }: { slug: string; children: React.ReactNode }) {
  const m = useMessages();

  return (
    <div className="not-prose my-8 flex flex-col sm:flex-row sm:items-center gap-4 rounded-2xl p-5 md:p-6 bg-gray-50 dark:bg-gray-900/60 ring-1 ring-gray-200 dark:ring-gray-800">
      <p className="flex-1 text-sm md:text-base">{children}</p>
      <Button size="lg" asChild>
        <a target="_blank" rel="noreferrer" href={guideWebStoreUrl(slug)}>
          <img src={chrome} alt="" className="inline mr-1" width={16} height={16} />
          <span>{m.guidePage.addToChrome}</span>
        </a>
      </Button>
    </div>
  );
}

// The boxed summary under the intro: which method fits which situation, with a jump link to each.
export function ShortAnswer({ items }: { items: Array<{ when: string; what: string; anchor: string; method: string }> }) {
  const m = useMessages();

  return (
    <div className="not-prose my-8 rounded-2xl p-5 md:p-6 ring-1 ring-primary-500/40 bg-primary-100/30 dark:bg-primary-900/20 dark:ring-primary-700">
      <p className="font-semibold">{m.guidePage.shortAnswer}</p>
      <ul className="mt-3 space-y-2 text-sm md:text-base">
        {items.map(({ when, what, anchor, method }) => (
          <li key={anchor}>
            <strong>{when}:</strong> {what}{' '}
            <a className="underline underline-offset-2" href={`#${anchor}`}>{method}</a>
          </li>
        ))}
      </ul>
    </div>
  );
}

// The FAQ at the end of a guide, and the FAQPage structured data that says the same thing: the two are
// built from one list, so they never disagree.
export function Faq({ items }: { items: Array<{ question: string; answer: string }> }) {
  const m = useMessages();
  const structuredData = {
    '@context': 'https://schema.org',
    '@type': 'FAQPage',
    mainEntity: items.map(({ question, answer }) => ({
      '@type': 'Question',
      name: question,
      acceptedAnswer: { '@type': 'Answer', text: answer },
    })),
  };

  return (
    <>
      <h2 id="faq">{m.guidePage.faq}</h2>

      {items.map(({ question, answer }) => (
        <React.Fragment key={question}>
          <h3>{question}</h3>
          <p>{answer}</p>
        </React.Fragment>
      ))}

      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(structuredData).replace(/</g, '\\u003c') }}
      />
    </>
  );
}

/** A link inside an article: site paths stay in the page's language. */
export { Link as GuideLink };
