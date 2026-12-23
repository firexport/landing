import React from "react";

// No analytics here (unlike pages/index/+Head.tsx), for the same reason as /uninstalled: the URL carries
// the install ID until the page strips it, and the page sends its own events under that ID (lib/welcome.ts).
export default function HeadWelcome() {
  return (
    <>
      <link rel="icon" href='/favicon.ico' />
      <meta name="robots" content="noindex" />
    </>
  );
}
