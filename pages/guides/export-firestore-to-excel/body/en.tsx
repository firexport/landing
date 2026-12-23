import React from 'react';

import { Faq, InstallCta, ShortAnswer, Updated } from '@/components/guides/GuideParts';
import Link from '@/components/shared/Link';
import { guidePath } from '@/data/config/guides';
import { INSTALL_URL, exportScript, firexportInUse, guide } from '../shared';

// What goes wrong when Excel opens a CSV, and the fix for each. Excel's own Text/CSV import (Power Query)
// is the fix for most of them: it only reads UTF-8 when the file starts with a byte order mark, and its
// data type detection can be turned off so every column stays text.
const CSV_PROBLEMS: Array<{ symptom: React.ReactNode; cause: React.ReactNode; fix: React.ReactNode }> = [
  {
    symptom: <>Accented or non-Latin text is garbled: “José Müller” shows as “JosÃ© MÃ¼ller”</>,
    cause: <>The CSV is UTF-8 without a byte order mark (BOM), so Excel reads it in your system’s legacy encoding</>,
    fix: <>Use a CSV that starts with a BOM (Firexport’s does), or set <strong>File Origin</strong> to 65001: Unicode (UTF-8)</>,
  },
  {
    symptom: <>Every row lands in column A</>,
    cause: <>Your region uses a semicolon as the list separator (common in Europe), and the file uses commas</>,
    fix: <>Set <strong>Delimiter</strong> to Comma</>,
  },
  {
    symptom: <>“00123” becomes 123, and a 20-digit ID becomes 1.23457E+19</>,
    cause: <>Excel turns anything that looks like a number into a number, and numbers keep only 15 digits</>,
    fix: <>Set data type detection to <strong>Do not detect data types</strong>, so every column arrives as text</>,
  },
  {
    symptom: <>Timestamps sort as text, not as dates</>,
    cause: <>Opened directly, Excel leaves ISO 8601 text such as 2026-08-24T04:16:09Z as text. With type detection off, every column is text</>,
    fix: <>In <strong>Transform Data</strong>, change the column’s type to Date/Time/Timezone</>,
  },
];

// The English article. Every other language's body/<locale>.tsx says the same, in that language, with the
// same sections and code blocks (the code is shared, ../shared.ts).
export default function Body() {
  return (
    <>
      <h1>How to export Firestore data to Excel</h1>

      <p className="lead">
        Excel can’t read Firestore directly, so every route goes through a file: a CSV you open in Excel, or
        an .xlsx a script writes for you. Getting the file is the easy part. Opening it without Excel
        garbling text, dropping leading zeros or cramming everything into one column is where most people
        get stuck, and this guide covers that too.
      </p>

      <Updated date={guide.updated}>Firexport, the extension in method 1, is ours. Method 2 doesn’t need it.</Updated>

      <ShortAnswer
        items={[
          {
            when: 'The results of one query, right now',
            what: 'export a CSV from the console’s Query builder with a browser extension, then import it with Data > From Text/CSV.',
            anchor: 'firebase-console',
            method: 'Method 1',
          },
          {
            when: 'A whole collection, with numbers and dates already typed',
            what: 'an Admin SDK script that writes an .xlsx file.',
            anchor: 'admin-sdk-script',
            method: 'Method 2',
          },
          {
            when: 'Google Sheets instead of Excel',
            what: 'import either file with File > Import.',
            anchor: 'google-sheets',
            method: 'Google Sheets',
          },
        ]}
      />

      <h2 id="firebase-console">1. Export a CSV from the Firebase console, then open it in Excel</h2>

      <p>
        The Firestore page in the Firebase console has a <strong>Query builder</strong> that runs a query
        and shows the results in a table, but nothing to download them with.{' '}
        <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport</a> is a free Chrome extension
        that adds an Export button next to those results.
      </p>

      <ol>
        <li>
          Install <a href={INSTALL_URL} target="_blank" rel="noreferrer">Firexport from the Chrome Web Store</a>.
        </li>
        <li>
          In the Firebase console, open <strong>Firestore Database</strong> and switch from{' '}
          <strong>Panel view</strong> to <strong>Query builder</strong> (top right of the Data tab).
        </li>
        <li>
          Pick the collection under <strong>Query scope</strong> and <strong>Path</strong>, add filters or
          a limit if you want, and click <strong>Run</strong>.
        </li>
        <li>
          Click <strong>Export</strong> above the results. Firexport goes through every page of the results
          and downloads one CSV file.
        </li>
        <li>
          In Excel, go to <strong>Data &gt; From Text/CSV</strong> (in the Get &amp; Transform Data group),
          pick the file, check the preview, and click <strong>Load</strong>. The table below says which
          setting to change if the preview looks wrong.
        </li>
      </ol>

      <figure>
        <img
          src={firexportInUse}
          alt="The Firestore Query builder in the Firebase console, with the Export button Firexport adds above the query results"
          width={2713}
          height={1799}
          loading="lazy"
          className="rounded-lg ring-1 ring-gray-200 dark:ring-gray-800"
        />
        <figcaption>The Export button sits above the Query builder results.</figcaption>
      </figure>

      <p>
        Firexport’s CSV starts with a UTF-8 byte order mark, so Excel reads non-English text correctly even
        if you just double-click the file. Double-clicking still lets Excel guess the separator and the
        types, which is why the import dialog is the safer route. Firexport writes ISO 8601 timestamps that
        Excel can turn into dates, and restores long maps and arrays the console cuts off with “…”. It is free
        in one project, the active project, and works in every project with Pro.
      </p>

      <InstallCta slug={guide.slug}>
        Export your next Firestore query to a CSV that opens cleanly in Excel, straight from the console.
      </InstallCta>

      <h3 id="csv-problems">When Excel mangles a CSV</h3>

      <p>
        These happen with any CSV, whichever way you exported it. All the fixes are settings in the{' '}
        <strong>From Text/CSV</strong> preview.
      </p>

      <div className="overflow-x-auto">
        <table>
          <thead>
            <tr>
              <th>What you see</th>
              <th>Why</th>
              <th>Fix</th>
            </tr>
          </thead>
          <tbody>
            {CSV_PROBLEMS.map(({ symptom, cause, fix }, index) => (
              <tr key={index}>
                <td>{symptom}</td>
                <td>{cause}</td>
                <td>{fix}</td>
              </tr>
            ))}
          </tbody>
        </table>
      </div>

      <p>
        Maps and arrays arrive as text in one cell, because a cell holds one value. If you need their
        fields as columns, select the column in <strong>Transform Data</strong> and use{' '}
        <strong>Parse &gt; JSON</strong>, then expand it. That needs valid JSON in every cell, which
        Firexport and the script below always write.
      </p>

      <h2 id="admin-sdk-script">2. Write an .xlsx file with an Admin SDK script</h2>

      <p>
        A script can skip the CSV step and write an Excel workbook directly, with each cell already the
        right type: numbers as numbers, timestamps as dates, and IDs as text, so nothing loses a leading
        zero. It needs Node.js and an account that can read Firestore: a project Owner or Editor, or the
        Cloud Datastore Viewer role.
      </p>

      <ol>
        <li>
          Install the Admin SDK and ExcelJS: <code>npm install firebase-admin exceljs</code>
        </li>
        <li>
          Sign in for local credentials: <code>gcloud auth application-default login</code>. On a
          server, point <code>GOOGLE_APPLICATION_CREDENTIALS</code> at a service account key instead.
        </li>
        <li>
          Save the script below as <code>export-to-excel.mjs</code>, replace{' '}
          <code>your-project-id</code>, and run <code>node export-to-excel.mjs users</code>.
        </li>
      </ol>

      <pre><code>{exportScript.trimEnd()}</code></pre>

      <ul>
        <li>
          The workbook has one sheet named after the collection, with a bold, frozen header row: a{' '}
          <code>documentId</code> column, then one column per field.
        </li>
        <li>
          Timestamps are Excel dates shown as <code>yyyy-mm-dd hh:mm:ss</code>, in UTC. Maps, arrays and
          geopoints are JSON text, and references are document paths.
        </li>
        <li>
          An Excel sheet holds 1,048,576 rows, and the script keeps every row in memory until it writes the
          file. For bigger collections, use the gcloud and BigQuery route in the{' '}
          <Link href={guidePath('export-firestore-to-csv')}>CSV guide</Link>.
        </li>
      </ul>

      <h2 id="google-sheets">Google Sheets</h2>

      <p>
        Google Sheets opens both files. Go to <strong>File &gt; Import</strong>, upload the CSV or the .xlsx,
        and choose where it goes (a new spreadsheet, a new sheet, or the current one).
      </p>

      <ul>
        <li>
          For a CSV, set the separator to <strong>Comma</strong> (or leave it on Detect automatically).
        </li>
        <li>
          Uncheck <strong>Convert text to numbers, dates, and formulas</strong> if your data has IDs, phone
          numbers or codes with leading zeros. Otherwise Sheets turns “00123” into 123.
        </li>
        <li>
          A spreadsheet holds 10 million cells in total, across all its sheets.
        </li>
      </ul>

      <Faq items={FAQ} />
    </>
  );
}

const FAQ = [
  {
    question: 'Can Excel connect to Firestore directly?',
    answer:
      'Not with a built-in connector: Excel’s Get Data has no Firestore source. You export a file first, either a CSV that Excel imports or an .xlsx a script writes, as this guide shows.',
  },
  {
    question: 'Why does Excel show garbled characters like “JosÃ©” in my CSV?',
    answer:
      'The file is UTF-8 but has no byte order mark, so Excel reads it in your system’s legacy encoding. Use a CSV that starts with a BOM (Firexport’s does), or import it with Data > From Text/CSV and set File Origin to 65001: Unicode (UTF-8).',
  },
  {
    question: 'How many rows can Excel or Google Sheets hold?',
    answer:
      'An Excel worksheet holds 1,048,576 rows, and a cell holds at most 32,767 characters. A Google Sheets spreadsheet holds 10 million cells in total. For bigger collections, export to CSV with gcloud and BigQuery and work with the data there.',
  },
  {
    question: 'Does exporting Firestore data cost money?',
    answer:
      'Every method reads each exported document at least once, and Firestore bills those as document reads. Within the daily free quota that costs nothing.',
  },
];
