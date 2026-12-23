export const CHROME_WEB_STORE_ID = 'jffbbophhgjoholadeeehbkecddgajhc';
export const CHROME_WEB_STORE_URL = `https://chromewebstore.google.com/detail/firexport/${CHROME_WEB_STORE_ID}`;

// `header` is the button in the site header, on every page that has one.
export type WebStoreCampaign = 'hero' | 'header' | 'bottom' | 'pricing' | 'uninstalled';

// Every link from this site to the Chrome Web Store goes through here so the listing's own analytics attribute the
// install to this site instead of "direct". Links open with `noreferrer`, so without these parameters the referrer is
// dropped and the click becomes untraceable. `content` says which page the link was on, for links that are on every
// page (the header's): utm_content.
export function webStoreUrl(campaign: WebStoreCampaign, content?: string): string {
  return withUtm('cta', campaign, content);
}

// Links from a guide page carry `utm_medium=guide` and the guide's slug as the campaign, so the listing's analytics can
// tell guide installs apart from the home page's buttons and from each other.
export function guideWebStoreUrl(slug: string): string {
  return withUtm('guide', slug);
}

// The same for a blog post that names Firexport (most don't): `utm_medium=blog` and the post's slug.
export function blogWebStoreUrl(slug: string): string {
  return withUtm('blog', slug);
}

function withUtm(medium: string, campaign: string, content?: string): string {
  const params = new URLSearchParams({
    utm_source: 'landing',
    utm_medium: medium,
    utm_campaign: campaign,
    ...(content ? { utm_content: content } : {}),
  });
  return `${CHROME_WEB_STORE_URL}?${params.toString()}`;
}
