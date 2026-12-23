import React, { useRef, useState, type FormEvent } from 'react';

import { Button } from '@/components/shared/ui/button';
import { siteConfig } from '@/data/config/site';
import { fill, useMessages } from '@/lib/i18n/react';
import type { UninstallParams } from '@/lib/uninstalled';
import {
  FIRESTORE_SURFACES,
  REMOVAL_REASONS,
  submitSurvey,
  SURVEY_LIMITS,
  type FirestoreSurface,
  type RemovalReason,
} from '@/lib/uninstallSurvey';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const optionClass =
  'flex items-center gap-3 rounded-md border border-gray-200 px-3 py-2.5 text-sm cursor-pointer hover:bg-gray-50 has-[:checked]:border-primary-500 has-[:checked]:bg-primary-100/20';
const fieldClass =
  'w-full rounded-md border-gray-300 text-sm placeholder:text-gray-400 focus:border-primary-500 focus:ring-primary-500';

/** "Why did you remove Firexport?" (lib/uninstallSurvey.ts), in the language the page resolved (its LocaleProvider).
 *  The answers are stored as codes, whatever the language. */
export function UninstallSurvey({ params }: { params: UninstallParams }) {
  const m = useMessages().uninstalled.survey;
  const [reasons, setReasons] = useState<RemovalReason[]>([]);
  const [otherReason, setOtherReason] = useState('');
  const [surface, setSurface] = useState<FirestoreSurface | null>(null);
  const [comment, setComment] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');
  const [reasonMissing, setReasonMissing] = useState(false);
  const firstReasonRef = useRef<HTMLInputElement>(null);

  const toggleReason = (code: RemovalReason, checked: boolean) => {
    // Kept in the order the choices are listed, whatever order they were ticked in.
    const next = REMOVAL_REASONS.filter((c) => (c === code ? checked : reasons.includes(c)));

    setReasons(next);

    if (next.length > 0) {
      setReasonMissing(false);
    }
  };

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === 'sending') {
      return;
    }

    if (reasons.length === 0) {
      setReasonMissing(true);
      firstReasonRef.current?.focus();
      return;
    }

    setStatus('sending');
    submitSurvey({ reasons, otherReason, surface, comment, email }, params)
      .then(() => setStatus('sent'))
      .catch((err) => {
        console.log(err);
        setStatus('failed');
      });
  };

  if (status === 'sent') {
    return (
      <div role="status" className="flex flex-col gap-2 rounded-md border border-gray-200 px-5 py-6">
        <h2 className="text-xl font-semibold">{m.thanksTitle}</h2>
        <p className="text-gray-600">{m.thanksBody}</p>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit} className="flex flex-col gap-8">
      <fieldset
        className="flex flex-col gap-2"
        aria-invalid={reasonMissing || undefined}
        aria-describedby={reasonMissing ? 'reason-missing' : undefined}
      >
        <legend className="mb-3 font-medium">
          {m.reasonLegend}{' '}
          <span className="text-red-500" aria-hidden="true">
            *
          </span>
        </legend>
        {REMOVAL_REASONS.map((code, index) => (
          <React.Fragment key={code}>
            <label className={optionClass}>
              <input
                ref={index === 0 ? firstReasonRef : undefined}
                type="checkbox"
                name="reasons"
                value={code}
                checked={reasons.includes(code)}
                onChange={(e) => toggleReason(code, e.target.checked)}
                className="rounded border-gray-300 text-primary-600 focus:ring-primary-500"
              />
              {m.reasons[code]}
            </label>
            {code === 'other' && reasons.includes('other') ? (
              <input
                type="text"
                aria-label={m.otherLabel}
                placeholder={m.otherPlaceholder}
                maxLength={SURVEY_LIMITS.otherReason}
                value={otherReason}
                onChange={(e) => setOtherReason(e.target.value)}
                className={fieldClass}
              />
            ) : null}
          </React.Fragment>
        ))}
        {reasonMissing ? (
          <p id="reason-missing" className="text-sm text-red-600">
            {m.pickOne}
          </p>
        ) : null}
      </fieldset>

      <fieldset className="flex flex-col gap-2">
        <legend className="mb-3 font-medium">{m.surfaceLegend}</legend>
        {FIRESTORE_SURFACES.map((code) => (
          <label key={code} className={optionClass}>
            <input
              type="radio"
              name="firestore_surface"
              value={code}
              checked={surface === code}
              onChange={() => setSurface(code)}
              className="border-gray-300 text-primary-600 focus:ring-primary-500"
            />
            {m.surfaces[code]}
          </label>
        ))}
      </fieldset>

      <div className="flex flex-col gap-3">
        <label htmlFor="survey-comment" className="font-medium">
          {m.commentLabel}
        </label>
        <textarea
          id="survey-comment"
          rows={4}
          placeholder={m.commentPlaceholder}
          maxLength={SURVEY_LIMITS.comment}
          value={comment}
          onChange={(e) => setComment(e.target.value)}
          className={fieldClass}
        />
      </div>

      <div className="flex flex-col gap-3">
        <label htmlFor="survey-email" className="font-medium">
          {m.emailLabel}
        </label>
        <input
          id="survey-email"
          type="email"
          autoComplete="email"
          placeholder={m.emailPlaceholder}
          maxLength={SURVEY_LIMITS.email}
          value={email}
          onChange={(e) => setEmail(e.target.value)}
          className={fieldClass}
        />
      </div>

      <div className="flex flex-col items-start gap-3">
        <Button type="submit" variant="primary" disabled={status === 'sending'}>
          {status === 'sending' ? m.sending : m.send}
        </Button>
        {status === 'failed' ? (
          <p role="alert" className="text-sm text-red-600">
            {fill(m.failed, {
              email: (
                <a className="underline" href={`mailto:${siteConfig.supportEmail}`}>
                  {siteConfig.supportEmail}
                </a>
              ),
            })}
          </p>
        ) : null}
      </div>
    </form>
  );
}
