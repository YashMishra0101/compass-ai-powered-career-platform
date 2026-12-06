import js from '@eslint/js';
import { defineConfig } from 'eslint/config';
import tseslint from 'typescript-eslint';

export default defineConfig({
  files: ['src/**/*.ts'], //means: apply this config only to TypeScript files inside the src folder, including files in any of its subfolders, at any depth.
  extends: [js.configs.recommended, tseslint.configs.recommended],
});


/*
Bro, we use `eslint.config.js` instead of `.ts` because it is a configuration file, not part of our application's source code. ESLint can read JavaScript configuration files directly without requiring extra TypeScript setup. Even though our backend uses TypeScript, it is completely normal to use JavaScript for configuration files.

The first line, `import js from "@eslint/js";`, imports the official JavaScript linting rules provided by ESLint. These rules help identify common coding problems, such as unused variables and unreachable code.

We import `@eslint/js` even though our project uses TypeScript because **TypeScript is built on top of JavaScript**. TypeScript includes normal JavaScript features, such as variables, functions, and loops. Therefore, many JavaScript linting rules are also useful for TypeScript code. We also use `typescript-eslint` to help ESLint understand TypeScript syntax and apply TypeScript-specific rules.

**Remember:** ESLint checks our original TypeScript files inside `src`, not the compiled JavaScript inside `dist`. We use `@eslint/js` for general coding rules and `typescript-eslint` for TypeScript support and additional rules.

*/