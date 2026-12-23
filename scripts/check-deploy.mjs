// Runs before a deploy uploads the site (`hosting.predeploy` in firebase.json). Only an official build
// (lib/officialBuild.ts) may go to firexport.dev: any other has no analytics, and its forms send nothing. Other
// Firebase projects may get any build.

import { readFileSync } from 'node:fs';
import process from 'node:process';

if (process.env.GCLOUD_PROJECT === 'firexport---prod') {
  const home = readFileSync(new URL('../dist/client/index.html', import.meta.url), 'utf8');

  if (!home.includes('https://www.googletagmanager.com/gtag/js')) {
    console.error('dist/ is not an official build. Set the token (.env.example) and run `pnpm build` again.');
    process.exit(1);
  }
}
