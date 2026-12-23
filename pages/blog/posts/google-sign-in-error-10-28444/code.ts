// The post's code blocks, kept out of the JSX so their braces and quotes stay as written. Code isn't translated.

// Code lines stay under 80 characters, which is what fits the reading column without scrolling.

// Where each build's SHA-1 comes from: signingReport and the debug keystore command are on Google's client-auth page
// (the debug keystore's password is "android"), and -printcert reads the certificate of an APK or AAB you have.
export const SHA1_COMMANDS = `# Every build variant's signing key, from the project root
./gradlew signingReport

# The debug keystore (password: android)
keytool -list -v -alias androiddebugkey -keystore ~/.android/debug.keystore

# The certificate that signed an APK or AAB you already have
keytool -printcert -jarfile app-release.aab`;

// The Web client ID as the server client ID, as the Credential Manager implementation guide builds both options.
// default_web_client_id is what the google-services plugin generates from the client_type 3 entry. google_sign_in 7
// reads that entry itself when google-services.json has it, so Flutter passes serverClientId only without the file.
export const SERVER_CLIENT_ID = `// Android (Kotlin): the Sign in with Google button
val buttonOption = GetSignInWithGoogleOption.Builder(
    serverClientId = getString(R.string.default_web_client_id),
).build()

// Android (Kotlin): the bottom sheet, offering every account on the device
val sheetOption = GetGoogleIdOption.Builder()
    .setServerClientId(getString(R.string.default_web_client_id))
    .setFilterByAuthorizedAccounts(false)
    .build()

// Flutter (google_sign_in 7), without google-services.json
await GoogleSignIn.instance.initialize(
  serverClientId: 'YOUR_WEB_CLIENT_ID.apps.googleusercontent.com',
);`;
