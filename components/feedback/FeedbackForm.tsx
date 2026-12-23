import React, { useEffect, useState, type FormEvent } from 'react';

import { Button } from '@/components/shared/ui/button';
import { siteConfig } from '@/data/config/site';
import { FEEDBACK_KINDS, FEEDBACK_LIMITS, submitFeedback, type FeedbackKind } from '@/lib/feedback';
import { fill, useLocale, useMessages } from '@/lib/i18n/react';

type Status = 'idle' | 'sending' | 'sent' | 'failed';

const pillClass =
  'cursor-pointer rounded-full border border-gray-300 px-4 py-1.5 text-sm font-medium text-gray-700 hover:bg-gray-50 has-[:checked]:border-primary-500 has-[:checked]:bg-primary-100/30 has-[:checked]:text-primary-700 has-[:focus-visible]:ring-2 has-[:focus-visible]:ring-primary-500 dark:border-slate-600 dark:text-gray-200 dark:hover:bg-slate-800 dark:has-[:checked]:bg-primary-900/40 dark:has-[:checked]:text-primary-200';
const fieldClass =
  'w-full rounded-md border-gray-300 text-sm placeholder:text-gray-400 focus:border-primary-500 focus:ring-primary-500 disabled:bg-gray-50 dark:border-slate-600 dark:bg-slate-900 dark:text-gray-100 dark:disabled:bg-slate-800';

/**
 * "A bug, an idea or a question?" — the feedback form (lib/feedback.ts), in the page's language. The extension's popup has
 * the same form. The topic is optional; the message is not; the email is only for a reply.
 *
 * The page is pre-rendered, so the form is in the HTML before React takes over. Until it does, everything is disabled
 * (`ready`): a form submitted then would be a plain GET that puts the message and the email in the address bar — the
 * reason /uninstalled waits for the browser before drawing its survey.
 */
export function FeedbackForm() {
  const m = useMessages().feedback;
  const locale = useLocale();
  const [ready, setReady] = useState(false);
  const [kind, setKind] = useState<FeedbackKind | null>(null);
  const [message, setMessage] = useState('');
  const [email, setEmail] = useState('');
  const [status, setStatus] = useState<Status>('idle');

  useEffect(() => {
    setReady(true);
  }, []);

  const mail = (
    <a className="underline" href={`mailto:${siteConfig.supportEmail}`}>
      {siteConfig.supportEmail}
    </a>
  );

  const onSubmit = (e: FormEvent<HTMLFormElement>) => {
    e.preventDefault();

    if (status === 'sending' || !message.trim()) {
      return;
    }

    setStatus('sending');
    // The locale name (`en`, `zh-TW` …), as the extension sends it: the language to reply in.
    submitFeedback({ kind, message, email }, locale)
      .then(() => setStatus('sent'))
      .catch((err) => {
        console.log(err);
        setStatus('failed');
      });
  };

  if (status === 'sent') {
    return (
      <div role="status" className="flex flex-col items-start gap-3 rounded-md border border-gray-200 px-5 py-6 dark:border-slate-700">
        <h2 className="text-xl font-semibold">{m.thanksTitle}</h2>
        <p className="text-gray-600 dark:text-gray-300">{m.thanksBody}</p>
        <Button
          type="button"
          variant="outline"
          onClick={() => {
            setKind(null);
            setMessage('');
            setEmail('');
            setStatus('idle');
          }}
        >
          {m.sendAnother}
        </Button>
      </div>
    );
  }

  return (
    <form onSubmit={onSubmit}>
      <fieldset disabled={!ready || status === 'sending'} className="flex flex-col gap-8">
        <fieldset className="flex flex-col gap-3">
          <legend className="mb-3 font-medium">{m.kindLegend}</legend>
          <div className="flex flex-wrap gap-2">
            {FEEDBACK_KINDS.map((code) => (
              <label key={code} className={pillClass}>
                <input
                  type="radio"
                  name="kind"
                  value={code}
                  checked={kind === code}
                  onChange={() => setKind(code)}
                  className="sr-only"
                />
                {m.kinds[code]}
              </label>
            ))}
          </div>
        </fieldset>

        <div className="flex flex-col gap-3">
          <label htmlFor="feedback-message" className="font-medium">
            {m.messageLabel}{' '}
            <span className="text-red-500" aria-hidden="true">
              *
            </span>
          </label>
          <textarea
            id="feedback-message"
            rows={6}
            required
            placeholder={m.messagePlaceholder}
            maxLength={FEEDBACK_LIMITS.message}
            value={message}
            onChange={(e) => {
              setMessage(e.target.value);
              setStatus((s) => (s === 'failed' ? 'idle' : s));
            }}
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col gap-3">
          <label htmlFor="feedback-email" className="font-medium">
            {m.emailLabel}
          </label>
          <input
            id="feedback-email"
            type="email"
            autoComplete="email"
            placeholder={m.emailPlaceholder}
            maxLength={FEEDBACK_LIMITS.email}
            value={email}
            onChange={(e) => setEmail(e.target.value)}
            className={fieldClass}
          />
        </div>

        <div className="flex flex-col items-start gap-3">
          <Button type="submit" variant="primary" disabled={!message.trim()}>
            {status === 'sending' ? m.sending : m.send}
          </Button>
          {status === 'failed' ? (
            <p role="alert" className="text-sm text-red-600">
              {fill(m.failed, { email: mail })}
            </p>
          ) : null}
        </div>
      </fieldset>

      <p className="mt-8 text-sm text-gray-500 dark:text-gray-400">{fill(m.orEmail, { email: mail })}</p>
    </form>
  );
}
