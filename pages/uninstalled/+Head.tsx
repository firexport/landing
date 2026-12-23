import React from "react";

// No analytics here (unlike pages/index/+Head.tsx): the URL carries the install ID until the page strips
// it, and a page view on the goodbye page says nothing the `uninstalled` event does not.
export default function HeadUninstalled() {
  return (
    <>
      <link rel="icon" href='/favicon.ico' />
      <meta name="robots" content="noindex" />
    </>
  );
}
