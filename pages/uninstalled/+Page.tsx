import "../index/index.css";

import React, { useEffect, useState } from 'react';

import logo from '@/assets/logo.png';
import { UninstallSurvey } from '@/components/uninstalled/UninstallSurvey';
import { GITHUB_ISSUES_NAME, NEW_ISSUE_URL } from '@/data/config/github';
import { siteConfig } from '@/data/config/site';
import { webStoreUrl } from '@/data/config/webStore';
import { LOCALE_TAGS, localizePath, resolveLocale, type Locale } from '@/lib/i18n/locale';
import { messagesFor } from '@/lib/i18n/messages';
import { fill, LocaleProvider } from '@/lib/i18n/react';
import { sendToMixpanel } from '@/lib/mixpanel';
import { buildUninstalledEvent, readUninstallParams, type UninstallParams } from '@/lib/uninstalled';

export default function Page() {
  // Pre-rendered HTML has no query string, so everything below waits for the browser: the language (the
  // extension's `lang`), the text in it, and the survey. A form in the pre-rendered HTML could be submitted
  // before React takes over, as a plain GET that puts the answers — the email too — in the address bar.
  const [state, setState] = useState<{ params: UninstallParams; locale: Locale } | null>(null);

  useEffect(() => {
    const read = readUninstallParams(window.location.search);
    // The browser's UI language, as the extension read it. Extensions from before its language work
    // (2026-09-27) send none; then the browser's own language, which is the same rule (the extension repo's
    // docs/i18n-language-selection.md).
    const locale = resolveLocale(read.lang ?? navigator.language);

    // Drop the parameters from the address bar: the install ID has no business in a bookmark or a shared link.
    window.history.replaceState(null, '', window.location.pathname);
    document.documentElement.lang = LOCALE_TAGS[locale];
    document.title = messagesFor(locale).uninstalled.title;
    setState({ params: read, locale });

    const token = import.meta.env.PUBLIC_ENV__MIXPANEL_TOKEN;
    const event = token ? buildUninstalledEvent(token, read, Date.now()) : null;

    if (event) {
      sendToMixpanel(event).catch((e) => console.log(e));
    }
  }, []);

  const m = messagesFor(state?.locale);
  const email = (
    <a className="underline" href={`mailto:${siteConfig.supportEmail}`}>
      {siteConfig.supportEmail}
    </a>
  );
  const issues = (
    <a className="underline" href={NEW_ISSUE_URL} target="_blank" rel="noopener noreferrer">
      {GITHUB_ISSUES_NAME}
    </a>
  );

  return (
    <main className="min-h-screen flex flex-col items-center px-4 py-12 md:py-20">
      <div className="w-full max-w-xl flex flex-col gap-6">
        <a href={localizePath('/', state?.locale ?? 'en')} aria-label={siteConfig.title} className="self-start">
          <img src={logo} alt={m.site.logoAlt} width={48} height={48} />
        </a>

        {state ? (
          <LocaleProvider locale={state.locale}>
            <div className="flex flex-col gap-2">
              <h1 className="text-2xl md:text-3xl font-semibold">{m.uninstalled.heading}</h1>
              <p className="text-gray-600">{m.uninstalled.lead}</p>
            </div>

            <UninstallSurvey params={state.params} />

            <div className="flex flex-col gap-1 text-sm text-gray-500">
              {state.params.browser !== 'firefox' ? (
                <p>
                  {fill(m.uninstalled.reinstall, {
                    link: (
                      <a className="underline" href={webStoreUrl('uninstalled')} target="_blank" rel="noreferrer">
                        {m.uninstalled.reinstallLink}
                      </a>
                    ),
                  })}
                </p>
              ) : null}
              <p>{fill(m.uninstalled.cloudBackup, { email })}</p>
              <p>{fill(m.uninstalled.questions, { issues })}</p>
            </div>
          </LocaleProvider>
        ) : null}
      </div>
    </main>
  );
}
