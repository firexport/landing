import React from "react";

import GoogleAnalytics from "@/components/shared/GoogleAnalytics";

// Links to GitHub, not something to find in search: `noindex`, so not in the sitemap (scripts/sitemap.mjs). The footer links to it on every page.
export default function Head() {
  return (
    <>
      <link rel="icon" href='/favicon.ico' />
      <meta name="robots" content="noindex" />
      <GoogleAnalytics />
    </>
  );
}
