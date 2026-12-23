// Usage: node seed-emulator.mjs orders.json orders   → writes a Firexport JSON export into the emulator's orders
// Start the emulator first (firebase emulators:start). This script never writes to production.
import { readFileSync } from 'node:fs';
import { initializeApp } from 'firebase-admin/app';
import { getFirestore, GeoPoint, Timestamp } from 'firebase-admin/firestore';

process.env.FIRESTORE_EMULATOR_HOST ??= '127.0.0.1:8080'; // the Admin SDK now talks to the emulator only
// The project ID the emulator runs with (firebase use, or --project). Another ID hides the data from the Emulator UI.
initializeApp({ projectId: 'your-project-id' });
const db = getFirestore();
const [file, collection] = process.argv.slice(2);
if (!file) throw new Error('Usage: node seed-emulator.mjs <file.json> [collection]');

// JSON has no timestamps, geopoints or references: list the fields that hold them. A dot reaches into a map.
const TYPES = { createdAt: 'timestamp', location: 'geopoint', owner: 'reference' };

function convert(type, value) {
  if (type === 'timestamp') {
    // ISO 8601 (Firexport), milliseconds, or the English console's text ("August 24, 2026 at 1:16:09 PM UTC+9")
    const date = new Date(typeof value === 'number' ? value : String(value).replace(' at ', ' '));
    if (Number.isNaN(date.getTime())) throw new Error(`not a timestamp: ${value}`);
    return Timestamp.fromDate(date);
  }
  if (type === 'geopoint') {
    if (typeof value === 'object') return new GeoPoint(value.latitude, value.longitude); // Firexport
    const m = String(value).match(/([\d.]+)° ([NS]), ([\d.]+)° ([EW])/); // the console's "[37.5665° N, 126.978° E]"
    if (!m) throw new Error(`not a geopoint: ${value}`);
    return new GeoPoint(m[1] * (m[2] === 'S' ? -1 : 1), m[3] * (m[4] === 'W' ? -1 : 1));
  }
  if (type === 'reference') {
    // "projects/p/databases/(default)/documents/users/u1" (Firexport) or "/users/u1" (the console's text)
    const path = String(value).replace(/^projects\/[^/]+\/databases\/[^/]+\/documents\//, '').replace(/^\//, '');
    if (path.includes('...')) throw new Error(`reference cut short by the console: ${value}`);
    return db.doc(path);
  }
  return value;
}

function toFirestore(data, prefix = '') {
  const out = {};
  for (const [key, value] of Object.entries(data)) {
    const path = prefix + key;
    if (TYPES[path] && value !== null) out[key] = convert(TYPES[path], value);
    else if (value && typeof value === 'object' && !Array.isArray(value)) out[key] = toFirestore(value, `${path}.`);
    else out[key] = value;
  }
  return out;
}

const rows = JSON.parse(readFileSync(file, 'utf8'));
// Convert every row before writing, so a bad value stops the script before anything is written.
const docs = rows.map(({ 'Document ID': id, 'Document Path': docPath, ...data }, index) => {
  // "Document Path" (Firexport's Include document path setting) also places subcollection documents.
  if (!docPath && !collection) throw new Error('No Document Path column: pass the collection to write to');
  try {
    return { ref: docPath ? db.doc(docPath) : db.collection(collection).doc(String(id)), data: toFirestore(data) };
  } catch (error) {
    throw new Error(`Row ${index + 1}: ${error.message}`);
  }
});

const writer = db.bulkWriter();
const failures = [];
for (const { ref, data } of docs) writer.set(ref, data).catch((error) => failures.push(`${ref.path}: ${error.message}`));
await writer.close();
console.log(`Wrote ${docs.length - failures.length} of ${docs.length} documents to the emulator`);
failures.forEach((failure) => console.log(failure));
