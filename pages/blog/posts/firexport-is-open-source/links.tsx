import React from 'react';

import GithubIcon from '@/components/shared/GithubIcon';
import { Button } from '@/components/shared/ui/button';
import { GITHUB_URL, ISSUES_URL, newIssueUrl } from '@/data/config/github';
import { siteConfig } from '@/data/config/site';

// What every language of this post links to. The bodies use these keys, so a translation links the same pages.
const ORG = 'https://github.com/firexport';

export const SRC = {
  landing: `${ORG}/landing`,
  functions: `${ORG}/functions`,
  license: `${GITHUB_URL}/blob/main/LICENSE`,
  analytics: `${GITHUB_URL}/blob/main/docs/analytics.md`,
  architecture: `${GITHUB_URL}/blob/main/docs/architecture.md`,
  security: `${GITHUB_URL}/blob/main/SECURITY.md`,
  contributing: `${GITHUB_URL}/blob/main/CONTRIBUTING.md`,
  build: `${GITHUB_URL}#install`,
  repository: GITHUB_URL,
  issues: ISSUES_URL,
  bug: newIssueUrl('bug'),
  idea: newIssueUrl('idea'),
  question: newIssueUrl('question'),
} as const;

export function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noopener noreferrer">
      {children}
    </a>
  );
}

export function SupportEmail() {
  return <a href={`mailto:${siteConfig.supportEmail}`}>{siteConfig.supportEmail}</a>;
}

/** The repository as a button. Its name is the same in every language. */
export function RepositoryButton() {
  return (
    <div className="not-prose my-8">
      <Button size="xl" variant="outline" asChild>
        <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer">
          <GithubIcon className="mr-2 h-5 w-5" />
          <span>firexport/firexport</span>
        </a>
      </Button>
    </div>
  );
}
