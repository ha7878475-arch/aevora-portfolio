import { fileURLToPath } from 'node:url';
import js from '@eslint/js';
import nextPlugin from '@next/eslint-plugin-next';
import tseslint from 'typescript-eslint';

const projectRoot = fileURLToPath(new globalThis.URL('.', import.meta.url)).replace(/\/$/, '');

export default [
  {
    ignores: [
      '.next/**',
      'node_modules/**',
      'next-env.d.ts',
      'next.config.mjs',
      'postcss.config.js',
      'tailwind.config.ts',
      'vite.config.*',
      'vitest.config.ts'
    ]
  },
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      globals: {
        URL: 'readonly'
      },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: projectRoot
      }
    },
    plugins: {
      '@next/next': nextPlugin
    },
    rules: {
      ...nextPlugin.configs.recommended.rules,
      ...nextPlugin.configs['core-web-vitals'].rules,
      'no-console': 'warn'
    }
  },
  js.configs.recommended,
  ...tseslint.configs.recommended
];
