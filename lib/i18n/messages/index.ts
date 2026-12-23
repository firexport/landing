// The translations, one file per locale, all shaped like the English original (`Messages`).
//
// Components get theirs through `useMessages()` (lib/i18n/react.tsx). The pages the extension opens, which
// pick their language in the browser, call `messagesFor` with the locale they resolved.

import { DEFAULT_LOCALE, type Locale } from '../locale';
import { de } from './de';
import { en, type Messages } from './en';
import { es } from './es';
import { fr } from './fr';
import { ja } from './ja';
import { ko } from './ko';
import { pt } from './pt';
import { zh } from './zh';
import { zhTW } from './zh-TW';

export type { Messages } from './en';

const MESSAGES: Record<Locale, Messages> = { en, es, pt, ja, ko, fr, de, zh, 'zh-TW': zhTW };

export function messagesFor(locale: Locale | undefined): Messages {
  return MESSAGES[locale ?? DEFAULT_LOCALE] ?? en;
}
