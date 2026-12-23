import React from 'react';

// The pages the post's facts come from, checked on 2026-11-09. No Google page mentions 28444; the Flutter issue is
// where the code is reported, with the Flutter team's explanation of why 6.x worked. The bodies link to these by key,
// so a translation links the same pages.
export const SRC = {
  statusCodes:
    'https://developers.google.com/android/reference/com/google/android/gms/common/api/CommonStatusCodes#DEVELOPER_ERROR',
  releases: 'https://developers.google.com/android/guides/releases',
  migration: 'https://developer.android.com/identity/sign-in/legacy-gsi-migration',
  implementation: 'https://developer.android.com/identity/sign-in/credential-manager-siwg-implementation',
  troubleshooting: 'https://developer.android.com/identity/sign-in/credential-manager-troubleshooting-guide',
  firebaseGoogle: 'https://firebase.google.com/docs/auth/android/google-signin',
  firebaseFaq: 'https://firebase.google.com/docs/android/troubleshooting-faq',
  servicesPlugin: 'https://firebase.google.com/docs/android/google-services-plugin-and-file',
  firebaseFingerprints: 'https://support.google.com/firebase/answer/6401008',
  oauthClients: 'https://support.google.com/cloud/answer/15549257',
  clientAuth: 'https://developers.google.com/android/guides/client-auth',
  playSigning: 'https://support.google.com/googleplay/android-developer/answer/9842756',
  internalSharing: 'https://support.google.com/googleplay/android-developer/answer/9844679',
  flutterAndroid: 'https://pub.dev/packages/google_sign_in_android',
  flutterIssue: 'https://github.com/flutter/flutter/issues/174319',
  codelab: 'https://codelabs.developers.google.com/sign-in-with-google-android',
} as const;

/** A link to one of the sources, opened in a new tab. */
export function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}
