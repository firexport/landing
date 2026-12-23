'use client';

import React, { useState } from 'react';
import { usePageContext } from 'vike-react/usePageContext';
import Link from './Link';
import { headerNavLinks } from '@/data/config/headerNavLinks';
import { extractLocale, LOCALE_NAMES, LOCALE_TAGS, LOCALES, localizePath } from '@/lib/i18n/locale';
import { useLocale, useMessages } from '@/lib/i18n/react';

const MobileNav = () => {
  const [navShow, setNavShow] = useState(false);
  const m = useMessages();
  const locale = useLocale();
  const { urlWithoutLocale } = extractLocale(usePageContext().urlPathname);

  const onToggleNav = () => {
    setNavShow((status) => {
      if (status) {
        document.body.style.overflow = 'auto';
      } else {
        // Prevent scrolling
        document.body.style.overflow = 'hidden';
      }
      return !status;
    });
  };

  return (
    <>
      <button
        aria-label={m.nav.menu}
        onClick={onToggleNav}
        className="sm:hidden"
      >
        <svg
          xmlns="http://www.w3.org/2000/svg"
          viewBox="0 0 20 20"
          fill="currentColor"
          className="text-gray-900 dark:text-gray-100 h-8 w-8"
        >
          <path
            fillRule="evenodd"
            d="M3 5a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 10a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1zM3 15a1 1 0 011-1h12a1 1 0 110 2H4a1 1 0 01-1-1z"
            clipRule="evenodd"
          />
        </svg>
      </button>
      <div
        className={`fixed left-0 top-0 z-20 h-full w-full transform opacity-95 dark:opacity-[0.98] bg-white duration-300 ease-in-out dark:bg-gray-950 ${
          navShow ? 'translate-x-0' : 'translate-x-full'
        }`}
      >
        <div className="flex justify-end">
          <button
            className="mr-8 mt-11 h-8 w-8"
            aria-label={m.nav.menu}
            onClick={onToggleNav}
          >
            <svg
              xmlns="http://www.w3.org/2000/svg"
              viewBox="0 0 20 20"
              fill="currentColor"
              className="text-gray-900 dark:text-gray-100"
            >
              <path
                fillRule="evenodd"
                d="M4.293 4.293a1 1 0 011.414 0L10 8.586l4.293-4.293a1 1 0 111.414 1.414L11.414 10l4.293 4.293a1 1 0 01-1.414 1.414L10 11.414l-4.293 4.293a1 1 0 01-1.414-1.414L8.586 10 4.293 5.707a1 1 0 010-1.414z"
                clipRule="evenodd"
              />
            </svg>
          </button>
        </div>
        <nav className="fixed mt-8 h-full overflow-y-auto pb-24">
          {headerNavLinks(m).map((link) => (
            <div key={link.href} className="px-12 py-4">
              <Link
                href={link.href}
                className="text-2xl font-bold tracking-widest text-gray-900 dark:text-gray-100"
                onClick={onToggleNav}
              >
                {link.title}
              </Link>
            </div>
          ))}

          {/* This page in every language — the header's select is hidden on phones. */}
          <div className="px-12 pt-6 pb-4 text-sm text-gray-500 dark:text-gray-400">{m.nav.language}</div>
          <ul aria-label={m.nav.language} className="flex flex-wrap gap-x-6 gap-y-3 px-12 pb-4">
            {LOCALES.map((option) => (
              <li key={option}>
                <a
                  href={localizePath(urlWithoutLocale, option)}
                  hrefLang={LOCALE_TAGS[option]}
                  lang={LOCALE_TAGS[option]}
                  aria-current={option === locale ? 'page' : undefined}
                  className={
                    option === locale
                      ? 'font-semibold text-gray-900 dark:text-gray-100'
                      : 'text-gray-600 dark:text-gray-300'
                  }
                >
                  {LOCALE_NAMES[option]}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </>
  );
};

export default MobileNav;
