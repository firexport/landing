import React from 'react';

// "What do you need?" drawn in HTML, so its words wrap in every language and stay readable on a phone: three needs, two
// answers. Files are the widest column, since they are the usual case, and their answer is Firexport up to 50,000
// documents; backups, BigQuery analysis and bigger files all go to the one official-method box. The boxes take
// `[overflow-wrap:normal]`: the article's `break-words` would split a word like BigQuery in a narrow column on a phone.

export type ChooseMethodLabels = {
  question: string;
  file: string;
  backup: string;
  analysis: string;
  /** Beside the arrow from files to Firexport. */
  small: string;
  /** Beside the arrow from files to the official method. */
  large: string;
  firexport: string;
  firexportLines: [string, string];
  official: string;
  officialLines: [string, string];
};

/** Columns: files, backup, analysis. The answers row spans them as Firexport | official method. */
const COLUMNS = 'grid grid-cols-[2fr_1fr_1fr]';
const LINE = 'bg-gray-300 dark:bg-gray-600';
const ARROW = 'text-gray-300 dark:text-gray-600';

function Down({ className, arrow = true }: { className: string; arrow?: boolean }) {
  return (
    <span aria-hidden="true" className={`absolute w-px ${LINE} ${className}`}>
      {arrow ? (
        <svg className={`absolute -bottom-px left-1/2 -translate-x-1/2 ${ARROW}`} width="9" height="6" viewBox="0 0 9 6">
          <path d="M0 0h9L4.5 6z" fill="currentColor" />
        </svg>
      ) : null}
    </span>
  );
}

function Across({ className, arrow = false }: { className: string; arrow?: boolean }) {
  return (
    <span aria-hidden="true" className={`absolute h-px ${LINE} ${className}`}>
      {arrow ? (
        <svg className={`absolute -right-px top-1/2 -translate-y-1/2 ${ARROW}`} width="6" height="9" viewBox="0 0 6 9">
          <path d="M0 0l6 4.5L0 9z" fill="currentColor" />
        </svg>
      ) : null}
    </span>
  );
}

function Need({ children }: { children: React.ReactNode }) {
  return (
    <div className="flex h-full items-center justify-center rounded-lg border border-gray-300 px-1 py-2.5 text-center text-xs font-semibold text-gray-900 [overflow-wrap:normal] sm:px-2 sm:text-sm dark:border-gray-600 dark:text-gray-100">
      {children}
    </div>
  );
}

function Answer({ tone, name, lines }: { tone: 'firexport' | 'official'; name: string; lines: [string, string] }) {
  const colors =
    tone === 'firexport'
      ? 'border-blue-500 bg-blue-50 dark:border-blue-400 dark:bg-blue-500/10'
      : 'border-orange-500 bg-orange-50 dark:border-orange-400 dark:bg-orange-500/10';

  return (
    <div className={`flex min-h-[88px] flex-1 flex-col items-center justify-center rounded-lg border-[1.5px] px-2 py-3 text-center ${colors}`}>
      <p className="text-base font-semibold text-gray-900 dark:text-gray-100">{name}</p>
      {lines.map((line) => (
        <p key={line} className="text-xs text-gray-600 dark:text-gray-400">
          {line}
        </p>
      ))}
    </div>
  );
}

export default function ChooseMethod({ labels }: { labels: ChooseMethodLabels }) {
  const l = labels;

  return (
    <figure className="not-prose my-8 text-sm">
      <div className="flex justify-center">
        <div className="rounded-lg border border-gray-300 px-4 py-2.5 font-semibold text-gray-900 dark:border-gray-600 dark:text-gray-100">
          {l.question}
        </div>
      </div>

      <div className="relative h-4">
        <Down className="left-1/2 top-0 h-full" arrow={false} />
      </div>

      <div className={`${COLUMNS} h-4`}>
        <div className="relative">
          <Across className="left-1/2 right-0 top-0" />
          <Down className="left-1/2 top-0 h-full" />
        </div>
        <div className="relative">
          <Across className="left-0 right-0 top-0" />
          <Down className="left-1/2 top-0 h-full" />
        </div>
        <div className="relative">
          <Across className="left-0 right-1/2 top-0" />
          <Down className="left-1/2 top-0 h-full" />
        </div>
      </div>

      <div className={COLUMNS}>
        <div className="px-1">
          <Need>{l.file}</Need>
        </div>
        <div className="px-1">
          <Need>{l.backup}</Need>
        </div>
        <div className="px-1">
          <Need>{l.analysis}</Need>
        </div>
      </div>

      <div className={COLUMNS}>
        <div className="relative flex flex-col px-1 pt-12">
          <Down className="left-[41%] top-0 h-12" />
          <span className="absolute right-[59%] top-1 mr-1.5 w-[37%] text-right text-[11px] leading-tight text-gray-500 dark:text-gray-400">
            {l.small}
          </span>
          {/* Over the limit: down past the Firexport box, then across into the official method. */}
          <Down className="left-[91%] top-0 h-[92px]" arrow={false} />
          <Across className="-right-1 left-[91%] top-[92px]" arrow />
          <span className="absolute right-[9%] top-1 mr-1.5 w-[45%] text-right text-[11px] leading-tight text-gray-500 dark:text-gray-400">
            {l.large}
          </span>
          <div className="mr-[18%] flex flex-1">
            <Answer tone="firexport" name={l.firexport} lines={l.firexportLines} />
          </div>
        </div>
        <div className="relative col-span-2 flex flex-col px-1 pt-12">
          <Down className="left-1/4 top-0 h-12" />
          <Down className="left-3/4 top-0 h-12" />
          <Answer tone="official" name={l.official} lines={l.officialLines} />
        </div>
      </div>
    </figure>
  );
}
