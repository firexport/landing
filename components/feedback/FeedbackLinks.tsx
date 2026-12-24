import React from 'react';
import { ArrowUpRightIcon, BugIcon, CircleHelpIcon, LightbulbIcon, type LucideIcon } from 'lucide-react';

import { ISSUE_KINDS, ISSUES_URL, newIssueUrl, type IssueKind } from '@/data/config/github';
import { siteConfig } from '@/data/config/site';
import { fill, useMessages } from '@/lib/i18n/react';

const ICONS: Record<IssueKind, LucideIcon> = { bug: BugIcon, idea: LightbulbIcon, question: CircleHelpIcon };

/**
 * A bug, an idea or a question: each opens its issue form in the extension's repository (data/config/github.ts). Issues
 * are public, so the last line has the address for what isn't. The extension's popup has the same three links.
 */
export function FeedbackLinks() {
  const m = useMessages().feedback;

  return (
    <div className="flex flex-col gap-6">
      <ul className="flex flex-col divide-y divide-gray-200 overflow-hidden rounded-md border border-gray-200 dark:divide-slate-700 dark:border-slate-700">
        {ISSUE_KINDS.map((kind) => {
          const Icon = ICONS[kind];

          return (
            <li key={kind}>
              <a
                href={newIssueUrl(kind)}
                target="_blank"
                rel="noopener noreferrer"
                className="flex items-center gap-4 px-5 py-4 font-medium hover:bg-gray-50 dark:hover:bg-slate-800"
              >
                <Icon className="h-5 w-5 shrink-0 text-primary-600 dark:text-primary-300" aria-hidden="true" />
                <span className="grow">{m.kinds[kind]}</span>
                <ArrowUpRightIcon className="h-4 w-4 shrink-0 text-gray-400" aria-hidden="true" />
              </a>
            </li>
          );
        })}
      </ul>

      <p className="text-sm">
        <a className="underline underline-offset-2" href={ISSUES_URL} target="_blank" rel="noopener noreferrer">
          {m.browse}
        </a>
      </p>

      <p className="text-sm text-gray-500 dark:text-gray-400">
        {fill(m.private, {
          email: (
            <a className="underline" href={`mailto:${siteConfig.supportEmail}`}>
              {siteConfig.supportEmail}
            </a>
          ),
        })}
      </p>
    </div>
  );
}
