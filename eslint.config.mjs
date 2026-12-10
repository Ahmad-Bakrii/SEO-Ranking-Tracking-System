import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import globals from 'globals'
import tseslint from 'typescript-eslint'

export default defineConfig(
  globalIgnores([
    '**/dist/**',
    '**/dist-ssr/**',
    '**/coverage/**',
    '.npm-cache/**',
    '**/.pnpm-store/**',
  ]),
  {
    files: ['**/*.{js,mjs}'],
    extends: [js.configs.recommended],
  },
  {
    files: ['**/*.config.{js,mjs}'],
    languageOptions: { globals: globals.node },
  },
  {
    files: [
      'client/src/**/*.{ts,tsx}',
      'server/src/**/*.ts',
      'packages/shared/src/**/*.ts',
    ],
    extends: [js.configs.recommended, tseslint.configs.recommended],
  },
)
