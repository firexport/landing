// @ts-nocheck

import eslint from "@eslint/js";
import react from "eslint-plugin-react/configs/recommended.js";
import globals from "globals";
import tseslint from "typescript-eslint";

export default tseslint.config(
  {
    ignores: [
      "dist/*",
      // Temporary compiled files
      "**/*.ts.build-*.mjs",

      // JS files at the root of the project
      "*.js",
      "*.cjs",
      "*.mjs",
    ],
  },
  eslint.configs.recommended,
  ...tseslint.configs.recommended,
  {
    languageOptions: {
      parserOptions: {
        warnOnUnsupportedTypeScriptVersion: false,
        sourceType: "module",
        ecmaVersion: "latest",
      },
    },
  },
  {
    rules: {
      "@typescript-eslint/no-unused-vars": [
        1,
        {
          argsIgnorePattern: "^_",
          // Props destructured only to omit them from a `...rest` spread.
          ignoreRestSiblings: true,
        },
      ],
      "@typescript-eslint/no-namespace": 0,
    },
  },

  {
    files: ["**/*.{js,mjs,cjs,jsx,mjsx,ts,tsx,mtsx}"],
    ...react,
    languageOptions: {
      ...react.languageOptions,
      globals: {
        ...globals.serviceworker,
        ...globals.browser,
      },
    },

    settings: {
      react: {
        version: "detect",
      },
    },
  },

  {
    // Scripts the guide pages show (imported with `?raw`). Readers run them in Node, not in the browser.
    files: ["pages/guides/**/*.mjs", "pages/guides/**/*.cjs"],
    languageOptions: {
      globals: globals.node,
    },
  },

  {
    // A Cloud Functions index.js, in CommonJS as `firebase init functions` writes JavaScript.
    files: ["pages/guides/**/*.cjs"],
    languageOptions: {
      sourceType: "commonjs",
    },
    rules: {
      "@typescript-eslint/no-require-imports": 0,
    },
  },

  {
    // Command-line helpers (pnpm new-post), run in Node.
    files: ["scripts/**/*.mjs"],
    languageOptions: {
      globals: globals.node,
    },
  },

  {
    rules: {
      // React 17+ automatic JSX transform: no React import needed for JSX.
      "react/react-in-jsx-scope": 0,
    },
  },
);
