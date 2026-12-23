// The post's code blocks, kept out of the JSX so their braces and quotes stay as written. Code isn't translated.

// Code lines stay under 80 characters, which is what fits the reading column without scrolling.

// An Enterprise database has an ID of its own (only Standard gets `(default)`), and the SDKs connect to `(default)`
// unless they are given one. The calls are the ones in Firebase's Enterprise quickstart and multiple-databases guide.
export const NAMED_DATABASE = `// Web
const db = getFirestore(app, 'app-db');

// Android (Kotlin)
val db = FirebaseFirestore.getInstance("app-db")

// iOS (Swift)
let db = Firestore.firestore(database: "app-db")

// Flutter
final db = FirebaseFirestore.instanceFor(
    app: Firebase.app(), databaseId: 'app-db');`;

// firebase.json's single-database form: rules and indexes deploy to `database`, and the emulator starts in `edition`.
// The post says to create the database in the console first. When `database` doesn't exist, `firebase deploy`
// creates it (firebase-tools 15.12.0, lib/deploy/firestore/prepare.js) without a data access mode unless
// `dataAccessMode` is set, and the API's default for Enterprise is Firestore access off and MongoDB access on. It
// never sets the Realtime Updates mode either. That one can be changed afterwards, with
// `gcloud firestore databases update --[no-]enable-realtime-updates` (a test database was switched off this way on
// 2026-12-10), though the REST reference still labels `realtimeUpdatesMode` Immutable.
export const FIREBASE_JSON = `{
  "firestore": {
    "database": "app-db",
    "edition": "enterprise",
    "rules": "firestore.rules",
    "indexes": "firestore.indexes.json"
  }
}`;

// The query INDEXES_JSON serves, quoted in the text.
export const INDEXED_QUERY = "where('authorId', '==', uid).orderBy('createdAt', 'desc')";

// The index for INDEXED_QUERY. No `density`: an Enterprise index is non-sparse (DENSE) by default, and the CLI only
// checks the field when it is there.
export const INDEXES_JSON = `{
  "indexes": [
    {
      "collectionGroup": "posts",
      "queryScope": "COLLECTION",
      "fields": [
        { "fieldPath": "authorId", "order": "ASCENDING" },
        { "fieldPath": "createdAt", "order": "DESCENDING" }
      ]
    }
  ]
}`;
