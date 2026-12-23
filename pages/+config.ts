import vikeReact from "vike-react/config";
import type { Config } from "vike/types";
import logoText from '@/assets/logo_text.png'

export default {
  title: "Firexport",
  image: logoText,
  // A static site: `pnpm build` writes every page as HTML.
  prerender: true,
  // The page's language, set from the URL by +onBeforeRoute.ts; components read it with useLocale()
  // (lib/i18n/react.tsx), in the browser too.
  passToClient: ['locale'],
  // Render through a stream on the server, awaited into one string: that is what makes the server wait for
  // React.lazy — the guides load their article per language that way (components/guides/GuidePage.tsx) —
  // where plain renderToString would emit the Suspense fallback into the pre-rendered HTML.
  stream: { require: true, enable: false },
  extends: vikeReact,
} satisfies Config;
