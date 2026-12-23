import React from 'react';

import { InstallCta, Updated } from '@/components/guides/GuideParts';
import ChooseMethod from '../ChooseMethod';
import Ext from '../Ext';
import { SRC, guide } from '../shared';

// English. The Korean article (body/ko.tsx) is the original; this one says the same in the same sections and anchors.
// Written to keep readers from getting confused rather than to tell them more. Sources: the comment at the top of
// ../shared.ts.
export default function Body() {
  return (
    <>
      <h1>A Much Easier Firestore Export Than the Official Way</h1>

      <p className="lead">
        To back up and restore, use the official method (managed export). If you need a CSV or JSON file, Firexport is
        much simpler. It handles up to 50,000 documents; beyond that, the official method is better.
      </p>

      <Updated date={guide.updated}>Firexport is a Chrome extension we make.</Updated>

      <h2 id="choose">Pick by what you need</h2>

      <ChooseMethod
        labels={{
          question: 'What do you need?',
          file: 'CSV or JSON files',
          backup: 'Backup and restore',
          analysis: 'BigQuery analysis',
          small: 'Up to 50,000',
          large: 'Over 50,000',
          firexport: 'Firexport',
          firexportLines: ['Right in the console', 'CSV, JSON, YAML files'],
          official: 'Official method',
          officialLines: ['Managed export, scheduled backups', 'Loaded into BigQuery'],
        }}
      />

      <p>
        Take files of up to 50,000 documents with Firexport, and use the official method for backups, analysis and files
        over 50,000. In fact, 97.6% of a year’s exports with Firexport were 10,000 documents or fewer.
      </p>

      <h2 id="compare">The official method and Firexport</h2>

      <div className="overflow-x-auto">
        <table className="[&_th]:[overflow-wrap:normal]">
          <thead>
            <tr>
              <th />
              <th>Official method (managed export)</th>
              <th>Firexport</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <th scope="row">What you need</th>
              <td>The Blaze plan, IAM roles, a Cloud Storage bucket, the gcloud CLI</td>
              <td>Chrome, signed in to the console</td>
            </tr>
            <tr>
              <th scope="row">What you get</th>
              <td>A format you can’t open directly (LevelDB)</td>
              <td>CSV, JSON, JSON Lines, YAML</td>
            </tr>
            <tr>
              <th scope="row">Scope</th>
              <td>The whole database or collection groups. A full export includes subcollections</td>
              <td>One query’s results. Subcollections are left out</td>
            </tr>
            <tr>
              <th scope="row">Values</th>
              <td>The original types</td>
              <td>The original values</td>
            </tr>
            <tr>
              <th scope="row">Cost</th>
              <td>One read per document, plus Cloud Storage</td>
              <td>
                One read per document (when the console runs the query). Firexport adds no reads, unless you have it
                fill in the long values the Enterprise query editor cuts short (one more for each document that has one)
              </td>
            </tr>
            <tr>
              <th scope="row">Restoring</th>
              <td>
                <code>gcloud firestore import</code>
              </td>
              <td>Not for backups</td>
            </tr>
            <tr>
              <th scope="row">Where it runs</th>
              <td>The server</td>
              <td>Your browser tab. Tested up to 50,000 documents</td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        The official method exports with one command, <code>gcloud firestore export gs://BUCKET_NAME</code>, and restores
        with <code>gcloud firestore import</code>. An import overwrites documents with the same ID.
      </p>

      <h2 id="firexport">Get a file with Firexport</h2>

      <ol>
        <li>
          In <strong>Firestore Database</strong>, switch from <strong>Panel view</strong> to{' '}
          <strong>Query builder</strong>.
        </li>
        <li>Pick the collection and run the query. For the whole collection, run it without a limit.</li>
        <li>
          <strong>Click Export and pick a format.</strong>
        </li>
      </ol>

      <p>
        <strong>For subcollections, run a collection group query</strong> and turn on “Include document path” in the
        settings.
      </p>

      <InstallCta slug={guide.slug}>Get your Firestore query results as a file, right from the Firebase console.</InstallCta>

      <h2 id="size">How much it handles</h2>

      <p>
        Firexport is enough up to a file of about 25 MB. With documents of ordinary size that’s about 50,000 of them; with
        large documents, the file reaches 25 MB with fewer.
      </p>

      <div className="overflow-x-auto">
        <table className="[&_th]:[overflow-wrap:normal]">
          <thead>
            <tr>
              <th>File size</th>
              <th>What Firexport does</th>
            </tr>
          </thead>
          <tbody>
            <tr>
              <td>Up to 25 MB</td>
              <td>Downloads as soon as you click</td>
            </tr>
            <tr>
              <td>Over 25 MB</td>
              <td>
                Asks where to save first, then writes to the file page by page. The export never has to fit in the tab’s
                memory
              </td>
            </tr>
          </tbody>
        </table>
      </div>

      <p>
        Writing page by page turns on by the estimated file size, not the number of documents, so a collection of large
        documents still exports to the end without memory trouble. It takes time in proportion to the number of documents
        (156 seconds for 50,000), so for data that often goes over 25 MB, the official method, which runs on the server, is
        better.
      </p>

      <p>The query builder’s limit goes up to 10,000, so to get more, run the query without a limit.</p>

      <h2 id="sources">Sources</h2>

      <ul>
        <li>
          <Ext href={SRC.exportImport}>Export and import data</Ext>: the Blaze plan, permissions, the LevelDB format, one
          read per document, overwriting on import
        </li>
        <li>
          <Ext href={SRC.backups}>Back up and restore data</Ext>: scheduled backups, restoring into a new database
        </li>
        <li>
          <Ext href={SRC.bigquery}>Loading data from Firestore exports</Ext>: loading into BigQuery needs{' '}
          <code>--collection-ids</code> at export
        </li>
      </ul>
    </>
  );
}
