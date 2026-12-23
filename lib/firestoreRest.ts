// Creating one document in Firestore (default) of firexport---prod through its REST API, from the browser —
// no SDK, no sign-in. The removal survey (lib/uninstallSurvey.ts) and the feedback form (lib/feedback.ts)
// write this way. The security rules (`firestore.rules`) are what make that safe: a visitor can create a
// document in those collections and read nothing back, and the rules check every field.

import { IS_OFFICIAL_BUILD } from './officialBuild';

const DATABASE = 'projects/firexport---prod/databases/(default)';

export type FirestoreValue = { stringValue: string } | { arrayValue: { values: FirestoreValue[] } };

export type FirestoreFields = Record<string, FirestoreValue>;

/**
 * Puts a trimmed string at `key`, unless it is blank or missing: a blank answer or a missing parameter is left
 * out, not stored empty.
 */
export function putText(fields: FirestoreFields, key: string, value: string | null | undefined): void {
  const trimmed = value?.trim();

  if (trimmed) {
    fields[key] = { stringValue: trimmed };
  }
}

/**
 * One `documents:commit` body. Pure. It creates the document — `exists: false` fails instead of
 * overwriting — and sets `submitted_at` to the server's time, which the rules check against
 * `request.time`.
 */
export function buildCreateCommit(collection: string, documentId: string, fields: FirestoreFields) {
  return {
    writes: [
      {
        update: { name: `${DATABASE}/documents/${collection}/${documentId}`, fields },
        currentDocument: { exists: false },
        updateTransforms: [{ fieldPath: 'submitted_at', setToServerValue: 'REQUEST_TIME' }],
      },
    ],
  };
}

/** Creates one document. Throws when Firestore did not take it (network, or the rules refused it), and in a build that
 *  isn't the maintainer's, before anything is sent: the form then says the message wasn't sent. */
export async function createDocument(collection: string, fields: FirestoreFields): Promise<void> {
  if (!IS_OFFICIAL_BUILD) {
    throw new Error('Not sent: this is not the official build (lib/officialBuild.ts).');
  }

  const response = await fetch(`https://firestore.googleapis.com/v1/${DATABASE}/documents:commit`, {
    method: 'POST',
    headers: { 'Content-Type': 'application/json' },
    body: JSON.stringify(buildCreateCommit(collection, newDocumentId(), fields)),
  });

  if (!response.ok) {
    throw new Error(`Firestore did not save the document: ${response.status} ${await response.text().catch(() => '')}`);
  }
}

const ID_ALPHABET = 'ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyz0123456789';

/** 20 characters from the alphabet of Firestore's own auto IDs. */
function newDocumentId(): string {
  const bytes = crypto.getRandomValues(new Uint8Array(20));

  return Array.from(bytes, (byte) => ID_ALPHABET[byte % ID_ALPHABET.length]).join('');
}
