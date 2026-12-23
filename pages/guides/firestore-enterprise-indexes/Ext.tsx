import React from 'react';

/** A link to one of the official pages in SRC (shared.ts), opened in a new tab. */
export default function Ext({ href, children }: { href: string; children: React.ReactNode }) {
  return (
    <a href={href} target="_blank" rel="noreferrer">
      {children}
    </a>
  );
}
