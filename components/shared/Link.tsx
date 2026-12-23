import React from "react";
import { AnchorHTMLAttributes } from 'react';
import { usePageContext } from "vike-react/usePageContext";

import { extractLocale, localizePath } from "@/lib/i18n/locale";
import { useLocale } from "@/lib/i18n/react";

export const CustomLink = ({
  href,
  ...rest
}: AnchorHTMLAttributes<HTMLAnchorElement>) => {
  const { urlPathname } = usePageContext();
  const locale = useLocale();
  const isInternalLink = href && href.startsWith('/');
  const isAnchorLink = href && href.startsWith('#');

  // Site paths stay in the page's language: '/changelog/' is '/ko/changelog/' on a Korean page.
  if (isInternalLink) {
    return <Link href={localizePath(href, locale)} {...rest} />;
  }

  // Same tab: a target="_blank" mailto: leaves a blank tab behind after the mail client opens.
  if (href?.startsWith('mailto:')) {
    return <a href={href} {...rest} />;
  }

  // The header and footer anchors ('#features', '#pricing', ...) are sections of the home page. On any
  // other page (the guides) they have to take the reader back to it, in the same language.
  if (isAnchorLink) {
    const { urlWithoutLocale } = extractLocale(urlPathname);

    return <a href={urlWithoutLocale === '/' ? href : `${localizePath('/', locale)}${href}`} {...rest} />;
  }

  return <a target="_blank" rel="noopener noreferrer" href={href} {...rest} />;
};

export default CustomLink;

function Link({ href, ...props }: AnchorHTMLAttributes<HTMLAnchorElement>) {
  const pageContext = usePageContext();
  // Compared without their locale prefixes, so '/ko/changelog/' is active on the Korean changelog.
  const current = extractLocale(pageContext.urlPathname).urlWithoutLocale;
  const target = href ? extractLocale(href).urlWithoutLocale : '';
  const isActive = !href ? false : target === "/" ? current === target : current.startsWith(target);
  return (
    <a {...props} href={href} className={[props.className, isActive ? "nav-link-active" : 'nav-link'].filter(Boolean).join(' ')} />
  );
}
