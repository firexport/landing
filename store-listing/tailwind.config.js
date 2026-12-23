// The site's Tailwind config, scanning the console kit and these frames instead of the site's pages.
import site from '../tailwind.config.js';

export default {
  ...site,
  content: { relative: true, files: ['../components/**/*.{ts,tsx}', './src/**/*.{ts,tsx}'] },
};
