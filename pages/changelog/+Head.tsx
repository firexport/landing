import React from "react";

import GoogleAnalytics from "@/components/shared/GoogleAnalytics";

export default function Head() {
  return (
    <>
      <link rel="icon" href='/favicon.ico' />
      <link rel="canonical" href="https://firexport.dev/changelog/" />
      <GoogleAnalytics />
    </>
  );
}
