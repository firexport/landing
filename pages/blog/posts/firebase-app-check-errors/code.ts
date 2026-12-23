// The post's code blocks, kept out of the JSX so their braces and quotes stay as written. Code isn't translated.

// Code lines stay under 80 characters, which is what fits the reading column without scrolling.

// The debug provider, in development builds only, one platform per paragraph. Android and Apple follow the
// debug-provider pages (the Android library is `implementation` there, so the release branch can name the Play
// Integrity factory); the web flag is the web debug-provider page's; Flutter is firebase_app_check 0.5's activate(),
// whose androidProvider/appleProvider parameters were removed in 0.5.0 (the Firebase Flutter samples still use them).
export const DEBUG_PROVIDER = `// Android (Kotlin): com.google.firebase:firebase-appcheck-debug
Firebase.appCheck.installAppCheckProviderFactory(
    if (BuildConfig.DEBUG) DebugAppCheckProviderFactory.getInstance()
    else PlayIntegrityAppCheckProviderFactory.getInstance(),
)

// iOS (Swift): before FirebaseApp.configure()
#if DEBUG
AppCheck.setAppCheckProviderFactory(AppCheckDebugProviderFactory())
#endif

// Web: before initializeAppCheck(), in development builds only
self.FIREBASE_APPCHECK_DEBUG_TOKEN = true;

// Flutter (firebase_app_check 0.5+)
await FirebaseAppCheck.instance.activate(
  providerAndroid: kDebugMode
      ? const AndroidDebugProvider()
      : const AndroidPlayIntegrityProvider(),
  providerApple: kDebugMode
      ? const AppleDebugProvider()
      : const AppleAppAttestWithDeviceCheckFallbackProvider(),
);`;

// The two Firebase AI Logic errors that name App Check, as the error-codes page prints them.
export const AI_LOGIC_ERRORS = `403 PERMISSION_DENIED: To access this model, you must enforce
Firebase App Check.

403 PERMISSION_DENIED: Firebase AI Logic has been deactivated in this
project. To resume using Firebase AI Logic, you must enforce Firebase
App Check.`;
