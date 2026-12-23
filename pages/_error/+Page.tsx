import React from "react";
import { usePageContext } from "vike-react/usePageContext";

import { useMessages } from "@/lib/i18n/react";

export default function Page() {
  const { is404 } = usePageContext();
  const m = useMessages();

  if (is404) {
    return (
      <>
        <h1>{m.error.notFoundTitle}</h1>
        <p>{m.error.notFoundText}</p>
      </>
    );
  }
  return (
    <>
      <h1>{m.error.serverErrorTitle}</h1>
      <p>{m.error.serverErrorText}</p>
    </>
  );
}
