// Firexport's public repositories (github.com/firexport). Links to them on this site come from here.

export const GITHUB_URL = 'https://github.com/firexport/firexport';
/** What the link is called. A name, so it is the same in every language. */
export const GITHUB_ISSUES_NAME = 'GitHub Issues';
export const ISSUES_URL = `${GITHUB_URL}/issues`;
/** GitHub's own list of the issue forms. */
export const NEW_ISSUE_URL = `${ISSUES_URL}/new/choose`;

/** In the order they are shown. */
export const ISSUE_KINDS = ['bug', 'idea', 'question'] as const;

export type IssueKind = (typeof ISSUE_KINDS)[number];

// The file names in the extension repository's .github/ISSUE_TEMPLATE. Its popup opens the same forms
// (utils/github.ts there). A name that is not there opens an empty issue.
const TEMPLATES: Record<IssueKind, string> = {
  bug: 'bug_report.yml',
  idea: 'feature_request.yml',
  question: 'question.yml',
};

/** A new issue with the form of that kind. */
export function newIssueUrl(kind: IssueKind): string {
  return `${ISSUES_URL}/new?template=${TEMPLATES[kind]}`;
}
