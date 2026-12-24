/** What every page shares: the name, the support address, and the paths that places outside this site link to. */
export const siteConfig = {
  title: 'Firexport',
  logoTitle: 'firexport',
  author: 'Firexport',
  // For purchases, license keys and anything else that must not be in a public issue (feedbackPath).
  supportEmail: 'jerry@firexport.dev',
  // pages/changelog/. The extension's popup links to it too, spelled out there, so the path is a contract with the
  // extension's repository.
  changelogPath: '/changelog/',
  // pages/privacy/. The Chrome Web Store listing's privacy policy URL points here, so keep the path.
  privacyPath: '/privacy/',
  // pages/roadmap/: a letter on where Firexport is going, in every language. Older versions of the extension link to it
  // in their own language (`/roadmap/`, `/ko/roadmap/`, …), so keep the path and the locale prefixes.
  roadmapPath: '/roadmap/',
  // pages/feedback/: which issue to open on GitHub, linked from the footer. The issue chooser of the extension's
  // repository links here for purchases and license keys, so keep the path.
  feedbackPath: '/feedback/',
};
