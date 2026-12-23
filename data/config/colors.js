/* Configure colors at https://shipixen.com/color-theme-explorer-shadcn */
// The site's colours, "Warm paper": a warm off-white page, warm greys and a burnt orange, softer than the logo's red:
// - `primary` (burnt orange): buttons, links, the rings and callouts on the console (Firexport's own controls), the
//   Pro card, the explorer's bar. `main` (#C2410C) is 5.2:1 on white, so white text on it and it as text on white
//   both pass AA.
// - `secondary` (amber): used sparingly (the hero's glow, outline buttons).
// - `neutral`: Tailwind's stone, a warm grey. tailwind.config.js draws the `slate` classes with it, so every page's
//   greys are warm without renaming them.
// The page's own colours (a cream background, a warm ink for text) are the shadcn variables in pages/index/index.css.
// The console drawings keep the Firebase console's own colours.

/** Tones of one colour, light to dark. Tailwind's 50 is `tint`; 100–200 `lighter`, 300–400 `light`, 500–600 `main`,
 *  700–800 `dark`, 900 `darker`. */
export const colors = {
  primary: { tint: '#fff7ed', lighter: '#ffedd5', light: '#fb923c', main: '#c2410c', dark: '#9a3412', darker: '#7c2d12' },
  secondary: { tint: '#fffbeb', lighter: '#fef3c7', light: '#fcd34d', main: '#f59e0b', dark: '#b45309', darker: '#78350f' },
  neutral: 'stone',
};
