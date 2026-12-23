import React from 'react'
import { cn } from '@/lib/utils';
import { siteConfig } from '@/data/config/site';
import { headerNavLinks } from '@/data/config/headerNavLinks';
import { useMessages } from '@/lib/i18n/react';
import { extractLocale } from '@/lib/i18n/locale';
import { usePageContext } from 'vike-react/usePageContext';
import { webStoreUrl } from '@/data/config/webStore';
import { Button } from '@/components/shared/ui/button';
import Image from '@/components/shared/Image';
import LanguageSelect from '@/components/shared/LanguageSelect';
import Link from './Link';
import MobileNav from './MobileNav';
import logoText from '@/assets/logo_text.png'

const Header = ({ className }: { className?: string }) => {
  const m = useMessages();
  // The header is on every page, so its store link says which one (utm_content), e.g. a guide's path.
  const { urlWithoutLocale } = extractLocale(usePageContext().urlPathname);

  return (
    <header
      className={cn(
        'w-full flex flex-col justify-center items-center',
        className,
      )}
    >
      <div
        className={cn(
          'flex items-center justify-between py-10 flex-wrap w-full pt-6 p-6 max-w-full container-wide',
          className,
        )}
      >
        <div>
          <Link href="/" aria-label={siteConfig.logoTitle}>
            <div className="flex items-center gap-3 justify-between">
              <Image
                src={logoText}
                alt={m.site.logoAlt}
                width={160}
                className="group-hover:animate-wiggle "
              />
            </div>
          </Link>
        </div>
        <div className="flex items-center leading-5 gap-4 sm:gap-6">
          {headerNavLinks(m).map((link) => (
            <Link
              key={link.href}
              href={link.href}
              className={link.fromMd ? 'hidden md:block' : 'hidden sm:block'}
            >
              <span>{link.title}</span>
            </Link>
          ))}
          {/* On phones the switcher is in the menu (MobileNav), so the header stays one line. */}
          <LanguageSelect className="hidden sm:inline-flex" />
          <Button size="sm" asChild className="hidden lg:inline-flex">
            <a target="_blank" rel="noreferrer" href={webStoreUrl('header', urlWithoutLocale)}>
              {m.nav.install}
            </a>
          </Button>
          <MobileNav />
        </div>
      </div>
    </header>
  );
};

export default Header;
