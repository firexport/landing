import React from "react";

import GoogleAnalytics from "@/components/shared/GoogleAnalytics";
import { updated } from "./updated";

export default function Head() {
  return (
    <>
      <link rel="icon" href='/favicon.ico' />
      <link rel="canonical" href="https://firexport.dev/privacy/" />
      <meta property="article:modified_time" content={updated} />
      <GoogleAnalytics />
    </>
  );
}
