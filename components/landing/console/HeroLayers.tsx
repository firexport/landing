// The home page's hero image. The Firebase console's document screen (screens.tsx, bare: no callouts), tilted back in
// 3D, and Firexport as a layer above it: the same screen again, lifted off the console, with everything hidden but
// Firexport's own controls (the `fx-mark` class — the Console usage tab, go to an ID, Fields in list, import, copy,
// edit, history, Change document ID). The console underneath keeps faint marks where they sat. At a glance: a layer of
// tools on top of the console you already use. Pointing at it lifts the layer a little higher (not with reduced
// motion).
//
// Decorative: the page hides it from screen readers, since the hero's text says the same. The CSS for the two layers is
// in pages/index/index.css (`.fx-base`, `.fx-top`).

import React from 'react';

import type { CloseUpKey } from './closeUps';
import { DocumentScreen } from './screens';

/** No callouts on the hero: every label is empty. */
const NO_LABELS = new Proxy({}, { get: () => '' }) as Record<CloseUpKey, string>;

export function HeroLayers() {
  return (
    <div aria-hidden="true" className="group relative mx-auto w-full max-w-5xl [perspective:2200px]">
      {/* A soft glow in the site's two colours behind the window. */}
      <div className="pointer-events-none absolute -inset-x-10 -bottom-6 top-24 -z-10 rounded-[3rem] bg-gradient-to-tr from-primary-300/30 via-secondary-300/20 to-primary-100/10 blur-3xl" />

      <div className="relative [transform-style:preserve-3d] [transform:rotateX(28deg)_rotateZ(-3deg)_scale(0.94)]">
        <div className="fx-base">
          <DocumentScreen t={NO_LABELS} bare />
        </div>
        <div className="fx-top pointer-events-none absolute inset-0 transition-transform duration-700 ease-out [transform:translateZ(110px)] group-hover:[transform:translateZ(150px)] motion-reduce:transition-none">
          <DocumentScreen t={NO_LABELS} bare />
        </div>
      </div>
    </div>
  );
}
