// Loads the site's TypeScript modules (the message tables) in Node through Vite, so the listing's words come from the
// same tables as the home page.
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '../..');

export async function loadSite() {
  const server = await createServer({
    root,
    configFile: false,
    logLevel: 'error',
    server: { middlewareMode: true, hmr: false },
    resolve: { alias: { '@': root } },
  });
  try {
    const { messagesFor } = await server.ssrLoadModule('/lib/i18n/messages/index.ts');
    const { LOCALES } = await server.ssrLoadModule('/lib/i18n/locale.ts');
    return { messagesFor, LOCALES };
  } finally {
    await server.close();
  }
}
