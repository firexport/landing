import React from 'react';

// The pages and code the post's facts come from, checked on 2026-11-09. The SDK links are pinned to the commits whose
// code the post describes (error messages, the web throttle, the Android and Apple backoff, the Storage and callable
// function rejections), since none of that is in the docs. The bodies link to them by these keys, so a translation
// links the same pages.
export const SRC = {
  overview: 'https://firebase.google.com/docs/app-check',
  enforcement: 'https://firebase.google.com/docs/app-check/enable-enforcement',
  metrics: 'https://firebase.google.com/docs/app-check/monitor-metrics',
  // The 20 debug tokens per app are stated only in the REST reference.
  debugTokenLimit: 'https://firebase.google.com/docs/reference/appcheck/rest/v1/projects.apps.debugTokens/create',
  playIntegrity: 'https://firebase.google.com/docs/app-check/android/play-integrity-provider',
  playQuota: 'https://developer.android.com/google/play/integrity/quota-limits',
  androidDebug: 'https://firebase.google.com/docs/app-check/android/debug-provider',
  appAttest: 'https://firebase.google.com/docs/app-check/ios/app-attest-provider',
  deviceCheck: 'https://firebase.google.com/docs/app-check/ios/devicecheck-provider',
  appleDebug: 'https://firebase.google.com/docs/app-check/ios/debug-provider',
  appAttestEnvironment:
    'https://developer.apple.com/documentation/bundleresources/entitlements/com.apple.developer.devicecheck.appattest-environment',
  // Where App Attest isn't available (Macs, most app extensions).
  appAttestSupport: 'https://developer.apple.com/documentation/devicecheck/dcappattestservice/issupported',
  recaptchaEnterprise: 'https://firebase.google.com/docs/app-check/web/recaptcha-enterprise-provider',
  recaptchaV3: 'https://firebase.google.com/docs/app-check/web/recaptcha-provider',
  recaptchaKey: 'https://docs.cloud.google.com/recaptcha/docs/create-key-website',
  webDebug: 'https://firebase.google.com/docs/app-check/web/debug-provider',
  flutterDebug: 'https://firebase.google.com/docs/app-check/flutter/debug-provider',
  flutterActivate:
    'https://pub.dev/documentation/firebase_app_check/latest/firebase_app_check/FirebaseAppCheck/activate.html',
  aiLogic: 'https://firebase.google.com/docs/ai-logic/app-check',
  aiLogicErrors: 'https://firebase.google.com/docs/ai-logic/error-codes',
  functions: 'https://firebase.google.com/docs/app-check/cloud-functions',
  customBackend: 'https://firebase.google.com/docs/app-check/custom-resource-backend',
  jsThrottle:
    'https://github.com/firebase/firebase-js-sdk/blob/8f4977509b3a014e390d2658913e469b6c59c391/packages/app-check/src/providers.ts',
  jsPlaceholder:
    'https://github.com/firebase/firebase-js-sdk/blob/8f4977509b3a014e390d2658913e469b6c59c391/packages/app-check/src/internal-api.ts',
  jsStorage:
    'https://github.com/firebase/firebase-js-sdk/blob/8f4977509b3a014e390d2658913e469b6c59c391/packages/storage/src/implementation/requests.ts',
  androidError:
    'https://github.com/firebase/firebase-android-sdk/blob/f27760badb7672cf6dc5d23ac030f69b7683c535/appcheck/firebase-appcheck/src/main/java/com/google/firebase/appcheck/internal/NetworkClient.java',
  androidBackoff:
    'https://github.com/firebase/firebase-android-sdk/blob/f27760badb7672cf6dc5d23ac030f69b7683c535/appcheck/firebase-appcheck/src/main/java/com/google/firebase/appcheck/internal/RetryManager.java',
  appleBackoff:
    'https://github.com/google/app-check/blob/c7eb17e5545f36e43dc50e70da09c2e999714e16/AppCheckCore/Sources/Core/Backoff/AppCheckCoreBackoffWrapper.swift',
  callableServer:
    'https://github.com/firebase/firebase-functions/blob/e313821e784b70c689145547dcaa356af150d8c2/src/common/providers/https.ts',
} as const;

/** A link to one of the sources, opened in a new tab. */
export function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}
