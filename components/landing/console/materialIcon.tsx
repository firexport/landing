// The extension's own icons (firexport's entrypoints/app.content/ui/icons.tsx), so a button drawn on the console is the
// one people then find there. The paths are from Material Symbols, under Apache-2.0 (THIRD-PARTY-NOTICES.md). Used by
// the console drawings (screens.tsx, closeUps.tsx).

import React from 'react';

const MATERIAL_PATHS = {
  export:
    'M440-320v-326L336-542l-56-58 200-200 200 200-56 58-104-104v326h-80ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z',
  import:
    'M440-200h80v-167l64 64 56-57-160-160-160 160 57 56 63-63v167ZM240-80q-33 0-56.5-23.5T160-160v-640q0-33 23.5-56.5T240-880h320l240 240v480q0 33-23.5 56.5T720-80H240Zm280-520v-200H240v640h480v-440H520ZM240-800v200-200 640-640Z',
  edit: 'M200-200h57l391-391-57-57-391 391v57Zm-80 80v-170l528-527q12-11 26.5-17t30.5-6q16 0 31 6t26 18l55 56q12 11 17.5 26t5.5 30q0 16-5.5 30.5T817-647L290-120H120Zm640-584-56-56 56 56Zm-141 85-28-29 57 57-29-28Z',
  copy: 'M360-240q-33 0-56.5-23.5T280-320v-480q0-33 23.5-56.5T360-880h360q33 0 56.5 23.5T800-800v480q0 33-23.5 56.5T720-240H360Zm0-80h360v-480H360v480ZM200-80q-33 0-56.5-23.5T120-160v-560h80v560h440v80H200Zm160-240v-480 480Z',
  goTo: 'M647-440H160v-80h487L423-744l57-56 320 320-320 320-57-56 224-224Z',
  bolt: 'm422-232 207-248H469l29-227-185 267h139l-30 208ZM320-80l40-280H160l360-520h80l-40 320h240L400-80h-80Zm151-390Z',
  /** The panel view's Fields in list button (the extension's `VisibilityIcon`). */
  visibility:
    'M480-320q75 0 127.5-52.5T660-500q0-75-52.5-127.5T480-680q-75 0-127.5 52.5T300-500q0 75 52.5 127.5T480-320Zm0-72q-45 0-76.5-31.5T372-500q0-45 31.5-76.5T480-608q45 0 76.5 31.5T588-500q0 45-31.5 76.5T480-392Zm0 192q-146 0-266-81.5T40-500q54-137 174-218.5T480-800q146 0 266 81.5T920-500q-54 137-174 218.5T480-200Zm0-300Zm0 220q113 0 207.5-59.5T832-500q-50-101-144.5-160.5T480-720q-113 0-207.5 59.5T128-500q50 101 144.5 160.5T480-280Z',
  /** The user list's Columns button (the extension's `ColumnsIcon`: drawn even-odd). */
  columns: 'M120-200V-760H840V-200Z M200-280H333V-680H200Z M413-280H547V-680H413Z M627-280H760V-680H627Z',
  /** The user list's Widen table button (the extension's `WidenIcon`). */
  widen: 'M120-200v-560h80v560h-80Zm640 0v-560h80v560h-80ZM240-480l120-120v80h240v-80l120 120-120 120v-80H360v80L240-480Z',
  /** The Chart button after Export on query results (the extension's `BarChartIcon`). */
  barChart: 'M640-160v-280h160v280H640Zm-240 0v-640h160v640H400Zm-240 0v-440h160v440H160Z',
  /** The chart's Save button (the extension's `DownloadIcon`). */
  download:
    'M480-320 280-520l56-58 104 104v-326h80v326l104-104 56 58-200 200ZM240-160q-33 0-56.5-23.5T160-240v-120h80v120h480v-120h80v120q0 33-23.5 56.5T720-160H240Z',
  /** Script's Run button (the extension's `PlayIcon` there). */
  play: 'm380-300 280-180-280-180v360ZM480-80q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Zm0-80q134 0 227-93t93-227q0-134-93-227t-227-93q-134 0-227 93t-93 227q0 134 93 227t227 93Zm0-320Z',
  /** Script's Done status (the extension's `DoneIcon` there). */
  done: 'm424-296 282-282-56-56-226 226-114-114-56 56 170 170Zm56 216q-83 0-156-31.5T197-197q-54-54-85.5-127T80-480q0-83 31.5-156T197-763q54-54 127-85.5T480-880q83 0 156 31.5T763-763q54 54 85.5 127T880-480q0 83-31.5 156T763-197q-54 54-127 85.5T480-80Z',
  meter:
    'M418-340q24 24 62 23.5t56-27.5l224-336-336 224q-27 18-28.5 55t22.5 61Zm62-460q59 0 113.5 16.5T696-734l-76 48q-33-17-68.5-25.5T480-720q-133 0-226.5 93.5T160-400q0 42 11.5 83t32.5 77h552q23-38 33.5-79t10.5-85q0-36-8.5-70T766-540l48-76q30 47 47.5 100T880-406q1 57-13 109t-41 99q-11 18-30 28t-40 10H204q-21 0-40-10t-30-28q-26-45-40-95.5T80-400q0-83 31.5-155.5t86-127Q252-737 325-768.5T480-800Zm7 313Z',
} as const;

export type MaterialIconName = keyof typeof MATERIAL_PATHS;

/** The icons whose holes are cut by the even-odd rule. */
const EVEN_ODD: ReadonlySet<MaterialIconName> = new Set(['columns']);

export function MaterialIcon({ name, className }: { name: MaterialIconName; className?: string }) {
  return (
    <svg
      aria-hidden="true"
      viewBox="0 -960 960 960"
      fill="currentColor"
      fillRule={EVEN_ODD.has(name) ? 'evenodd' : undefined}
      className={className}
    >
      <path d={MATERIAL_PATHS[name]} />
    </svg>
  );
}
