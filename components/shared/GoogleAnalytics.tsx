import React from "react";

import { IS_OFFICIAL_BUILD } from "@/lib/officialBuild";

// firexport.dev's Google Analytics. Only pages people find on their own load it: the pages the extension opens
// (/welcome, /uninstalled) send their own Mixpanel events and stay out of it.
export default function GoogleAnalytics() {
  if (!IS_OFFICIAL_BUILD) return null;

  return (
    <>
      <script async src="https://www.googletagmanager.com/gtag/js?id=G-S1014W8XME"></script>
      <script
        dangerouslySetInnerHTML={{
          __html: `window.dataLayer = window.dataLayer || [];
          function gtag(){dataLayer.push(arguments);}
          gtag('js', new Date());

          gtag('config', 'G-S1014W8XME');`,
        }}
      ></script>
    </>
  );
}
