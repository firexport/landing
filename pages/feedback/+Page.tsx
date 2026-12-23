import "@/pages/index/index.css";

import React from 'react';

import { FeedbackForm } from '@/components/feedback/FeedbackForm';
import Header from '@/components/shared/Header';
import Footer from '@/components/shared/Footer';
import { useLocalizePath, useMessages } from '@/lib/i18n/react';

// The feedback form (lib/feedback.ts), linked from the footer. One page per locale like the other site pages
// (/ko/feedback/ …): the form, its messages and the language sent with an answer follow the page.
export default function Page() {
  const m = useMessages();
  const localize = useLocalizePath();

  return (
    <>
      <Header />

      <main className="w-full px-6 pb-16">
        <div className="mx-auto flex max-w-xl flex-col gap-6">
          <p className="text-sm text-gray-500 dark:text-gray-400">
            <a href={localize('/')} className="hover:underline">Firexport</a>
            <span aria-hidden="true"> / </span>
            <span>{m.feedback.title}</span>
          </p>

          <div className="flex flex-col gap-2">
            <h1 className="text-2xl md:text-3xl font-semibold">{m.feedback.title}</h1>
            <p className="text-gray-600 dark:text-gray-300">{m.feedback.lead}</p>
          </div>

          <FeedbackForm />
        </div>
      </main>

      <Footer />
    </>
  );
}
