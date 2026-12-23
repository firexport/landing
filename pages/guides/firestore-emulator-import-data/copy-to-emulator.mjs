// Usage: node copy-to-emulator.mjs users orders   → copies those collections, subcollections included, into the emulator
// Reads production with your own credentials and writes only to the emulator. Start the emulator first.
import { initializeApp } from 'firebase-admin/app';
import { getFirestore } from 'firebase-admin/firestore';

// With this variable set, the "production" app below would read the emulator instead.
if (process.env.FIRESTORE_EMULATOR_HOST) throw new Error('Unset FIRESTORE_EMULATOR_HOST first');
const PROJECT_ID = 'your-project-id';
const LIMIT = 1000; // documents per collection, at each level: every document read is billed

const prod = getFirestore(initializeApp({ projectId: PROJECT_ID }, 'production'));
const local = getFirestore(initializeApp({ projectId: PROJECT_ID }, 'emulator'));
// Every write goes to this host. With ssl: false the SDK sends the emulator's admin token, so rules don't apply.
local.settings({ host: '127.0.0.1:8080', ssl: false });

const writer = local.bulkWriter();
let copied = 0;
async function copy(collectionRef) {
  const snapshot = await collectionRef.limit(LIMIT).get();
  for (const doc of snapshot.docs) {
    // The same path in the emulator. Timestamps, geopoints, bytes and references keep their types.
    writer.set(local.doc(doc.ref.path), doc.data()).then(() => copied++);
    for (const sub of await doc.ref.listCollections()) await copy(sub);
  }
}

const collections = process.argv.slice(2);
if (collections.length === 0) throw new Error('Usage: node copy-to-emulator.mjs <collection> [more collections]');
for (const id of collections) await copy(prod.collection(id));
await writer.close();
console.log(`Copied ${copied} documents into the emulator`);
