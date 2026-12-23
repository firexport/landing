/** What every page shares: the name, the support address, and the paths that places outside this site link to. */
export const siteConfig = {
  title: 'Firexport',
  logoTitle: 'firexport',
  author: 'Firexport',
  // The other way in besides the form (feedbackPath). The form and the extension's popup show this address.
  supportEmail: 'jerry@firexport.dev',
  // pages/changelog/. The extension's popup links to it too, spelled out there, so the path is a contract with the
  // extension's repository.
  changelogPath: '/changelog/',
  // pages/privacy/. The Chrome Web Store listing's privacy policy URL points here, so keep the path.
  privacyPath: '/privacy/',
  // pages/roadmap/: a letter on where Firexport is going, in every language. Older versions of the extension link to it
  // in their own language (`/roadmap/`, `/ko/roadmap/`, …), so keep the path and the locale prefixes.
  roadmapPath: '/roadmap/',
  // pages/feedback/: the feedback form, linked from the footer. The extension's popup has its own copy of the form and
  // does not link here.
  feedbackPath: '/feedback/',
};
