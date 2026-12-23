// The survey on /uninstalled ("why did you remove Firexport?"), in the browser's language like /welcome (the
// extension repository's docs/i18n-language-selection.md).
//
// Answers go from the browser straight to Firestore in firexport---prod through its REST API — no SDK, no
// sign-in (lib/firestoreRest.ts). The security rules (`firestore.rules`) are what make that safe: a visitor
// can create a document in the survey collection and read nothing back, and the rules check every field.
// The codes and limits below are that contract — change `firestore.rules` with them and deploy it
// (`firebase deploy --only firestore:rules`).
//
// Choices are stored as codes, not as labels, so every language's page writes the same values. The labels are
// in lib/i18n/messages (`uninstalled.survey.reasons` and `.surfaces`, by code).

import { createDocument, putText, type FirestoreFields } from './firestoreRest';
import type { UninstallParams } from './uninstalled';

export const REMOVAL_REASONS = [
  'export_button_not_found',
  'nothing_in_console',
  'did_not_know_how',
  'needs_paid_license',
  'export_not_what_needed',
  'needed_once',
  'just_trying',
  'other',
] as const;

export type RemovalReason = (typeof REMOVAL_REASONS)[number];

export const FIRESTORE_SURFACES = ['firebase_console', 'cloud_console', 'both'] as const;

export type FirestoreSurface = (typeof FIRESTORE_SURFACES)[number];

/** Characters. The rules allow exactly these; the inputs' `maxLength` keeps a visitor inside them. */
export const SURVEY_LIMITS = { otherReason: 500, comment: 2000, email: 254 } as const;

/** `pnpm dev` writes to its own collection, so a local test never sits among real answers. */
export const SURVEY_COLLECTION = import.meta.env.DEV ? 'uninstall_feedback_dev' : 'uninstall_feedback';

export type SurveyAnswers = {
  reasons: RemovalReason[];
  otherReason: string;
  surface: FirestoreSurface | null;
  comment: string;
  email: string;
};

/**
 * The document's fields, as the rules expect them. Pure.
 *
 * Blank answers and missing parameters are left out, not stored empty. `other_reason` goes only with the
 * `other` reason. The install ID joins an answer to its `uninstalled` event in Mixpanel. `lang` is the browser
 * language the extension sends; versions before its 2026-09-27 language work send none.
 */
export function buildSurveyFields(answers: SurveyAnswers, params: UninstallParams): FirestoreFields {
  const fields: FirestoreFields = {
    reasons: { arrayValue: { values: answers.reasons.map((code) => ({ stringValue: code })) } },
  };
  const put = (key: string, value: string | null) => putText(fields, key, value);

  if (answers.reasons.includes('other')) put('other_reason', answers.otherReason);
  put('firestore_surface', answers.surface);
  put('comment', answers.comment);
  put('email', answers.email);
  put('install_id', params.id);
  put('version', params.version);
  put('browser', params.browser);
  put('lang', params.lang);

  return fields;
}

/** Saves one answer. Throws when Firestore did not take it (network, or the rules refused it). */
export async function submitSurvey(answers: SurveyAnswers, params: UninstallParams): Promise<void> {
  await createDocument(SURVEY_COLLECTION, buildSurveyFields(answers, params));
}
