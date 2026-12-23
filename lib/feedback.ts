// The feedback form: a bug, an idea or a question, sent to the developer. Two places show it — this site's /feedback/
// page (components/feedback/FeedbackForm.tsx, linked from the footer) and the extension's toolbar popup (its
// entrypoints/popup/FeedbackView.tsx). Both write to the same collection in Firestore of firexport---prod
// (lib/firestoreRest.ts), and `source` tells them apart.
//
// The codes and limits below are a contract with `firestore.rules` and with the extension's utils/feedback.ts:
// change all three together, then deploy the rules (`firebase deploy --only firestore:rules`). The topics are
// stored as codes, so every language writes the same values; their labels are `feedback.kinds` in
// lib/i18n/messages.

import { createDocument, putText, type FirestoreFields } from './firestoreRest';

export const FEEDBACK_KINDS = ['bug', 'idea', 'question', 'other'] as const;

export type FeedbackKind = (typeof FEEDBACK_KINDS)[number];

/** Characters. The rules allow exactly these; the inputs' `maxLength` keeps a visitor inside them. */
export const FEEDBACK_LIMITS = { message: 5000, email: 254 } as const;

/** `pnpm dev` writes to its own collection, so a local test never sits among real messages. */
export const FEEDBACK_COLLECTION = import.meta.env.DEV ? 'feedback_dev' : 'feedback';

export type Feedback = {
  kind: FeedbackKind | null;
  message: string;
  email: string;
};

/**
 * The document's fields, as the rules expect them. Pure.
 *
 * Blank answers are left out. Unlike the extension, this page knows nothing about an installation, so the only
 * context it adds is the page's language (`lang`, a tag like `ko` or `zh-TW`) — the language to reply in.
 */
export function buildFeedbackFields(feedback: Feedback, lang: string): FirestoreFields {
  const fields: FirestoreFields = {};

  putText(fields, 'message', feedback.message);
  putText(fields, 'kind', feedback.kind);
  putText(fields, 'email', feedback.email);
  putText(fields, 'source', 'landing');
  putText(fields, 'lang', lang);

  return fields;
}

/** Saves one message. Throws when Firestore did not take it (network, or the rules refused it). */
export async function submitFeedback(feedback: Feedback, lang: string): Promise<void> {
  await createDocument(FEEDBACK_COLLECTION, buildFeedbackFields(feedback, lang));
}
