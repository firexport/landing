import React from 'react'

import GithubIcon from '@/components/shared/GithubIcon';
import Image from '@/components/shared/Image';
import { cn } from '@/lib/utils';
import { MailIcon } from 'lucide-react';

import { usePageContext } from 'vike-react/usePageContext';

import { GITHUB_URL } from '@/data/config/github';
import { siteConfig } from '@/data/config/site';
import { extractLocale, LOCALE_NAMES, LOCALE_TAGS, LOCALES, localizePath } from '@/lib/i18n/locale';
import { useLocale, useMessages } from '@/lib/i18n/react';
import Link from './Link';
import { Button } from '@/components/shared/ui/button';
import { footerLinks } from '@/data/config/footerLinks';
import logo from '@/assets/logo.png'

export default function Footer({ className }: { className?: string }) {
  const m = useMessages();
  const locale = useLocale();
  const { urlPathname } = usePageContext();
  const { urlWithoutLocale } = extractLocale(urlPathname);
  const columns = footerLinks(m);
  const columnNumber = columns.filter(({ links }) => links.length).length;

  return (
    <footer
      className={cn(
        'mt-auto w-full bg-gradient-to-r from-white/5 via-white/60 to-white/5 backdrop-blur-sm dark:from-slate-700/5 dark:via-slate-700/60 dark:to-slate-700/5',
        className,
      )}
    >
      <div
        className={cn(
          'flex flex-col gap-4 justify-between items-center w-full md:my-10 p-6',
        )}
      >
        <div className="w-full flex flex-col md:flex-row justify-between gap-6 mt-12  p-6 max-w-full container-wide">
          <div className="w-full flex flex-col gap-4 md:max-w-xs lg:max-w-sm">
            <Link href="/" aria-label={siteConfig.title}>
              <div className="flex items-center gap-3 justify-start">
                <Image
                  src={logo}
                  alt={m.site.logoAlt}
                  height={72}
                  width={72}
                  className="group-hover:animate-wiggle "
                />
              </div>
            </Link>

            <div className="text-lg font-semibold h-full">{siteConfig.title}</div>

            <p className="text-sm opacity-70">{m.site.tagline}</p>

            <p className="text-xs">Copyright © {siteConfig.author}</p>
          </div>

          <div
            className={cn(
              'grid md:grid-cols-2 gap-12 items-start mt-6 md:mt-0',
              columnNumber === 3 ? 'md:grid-cols-3' : '',
              columnNumber === 4 ? 'lg:grid-cols-4' : '',
            )}
          >
            {columns
              .filter(({ links }) => links.length)
              .map((column, index) => {
                return (
                  <ul
                    key={index}
                    className={cn(
                      'flex flex-col flex-wrap gap-4 justify-center w-full text-xs',
                    )}
                  >
                    {column.columnName ? (
                      <li>
                        <p className="text-slate-900 dark:text-slate-100 font-light text-base">
                          {column.columnName}
                        </p>
                      </li>
                    ) : null}

                    {column.links.map((link, index) => {
                      if (!link.href) {
                        return null;
                      }

                      return (
                        <li key={index}>
                          <Link
                            href={link.href}
                          >
                            <span>{link.title}</span>
                          </Link>
                        </li>
                      );
                    })}
                  </ul>
                );
              })}
          </div>
        </div>
      </div>

      <div>
        <hr
          className="w-full my-4 border-0 bg-gradient-to-r from-white/5 via-black/10 to-white/5 dark:from-black/5 dark:via-white/30 dark:to-black/5"
          style={{ height: '1px' }}
        />

        <div className="py-8 px-2 flex flex-col items-center">
          {/* This page in every language. The header's select does the same; these are links for crawlers. */}
          <nav aria-label={m.nav.language} className="mb-6 flex flex-wrap justify-center gap-x-4 gap-y-2 px-4 text-sm">
            {LOCALES.map((option) => (
              <a
                key={option}
                href={localizePath(urlWithoutLocale, option)}
                hrefLang={LOCALE_TAGS[option]}
                lang={LOCALE_TAGS[option]}
                aria-current={option === locale ? 'page' : undefined}
                className={
                  option === locale
                    ? 'font-medium text-gray-900 dark:text-gray-100'
                    : 'text-gray-500 hover:underline dark:text-gray-400'
                }
              >
                {LOCALE_NAMES[option]}
              </a>
            ))}
          </nav>

          <div className="mb-3 flex flex-wrap justify-center gap-4">
            <Button variant="ghost" size="icon" asChild>
              <a href={GITHUB_URL} target="_blank" rel="noopener noreferrer" aria-label="GitHub">
                <GithubIcon className="w-6 h-6" />
              </a>
            </Button>
            <a href={`mailto:${siteConfig.supportEmail}`}>
              <Button variant="ghost" size="icon" aria-label="Email">
                <MailIcon className="w-6 h-6" />
              </Button>
            </a>
          </div>
          <div className="w-full text-center lg:flex lg:justify-center p-4 mb-2 space-x-2 text-sm text-gray-500 dark:text-gray-400">
            <span>{siteConfig.author}</span>
            <span>{` • `}</span>
            <span>{`© ${new Date().getFullYear()}`}</span>
          </div>
          <p className="max-w-2xl px-4 text-center text-xs text-gray-500 dark:text-gray-400">{m.site.trademark}</p>
        </div>
      </div>
    </footer>
  );
}
