import babelParser from '@babel/eslint-parser'
import js from '@eslint/js'
import { defineConfig, globalIgnores } from 'eslint/config'
import prettier from 'eslint-config-prettier/flat'
import hooks from 'eslint-plugin-react-hooks'
import refresh from 'eslint-plugin-react-refresh'
import globals from 'globals'

// Babel leaves JSX component references out of ESLint's scope analysis.
const jsxUsesVars = {
  create(context) {
    return {
      JSXOpeningElement(node) {
        let name = node.name
        while (name.type === 'JSXMemberExpression') name = name.object
        if (
          name.type === 'JSXIdentifier' &&
          (name !== node.name || !/^[a-z]/.test(name.name))
        ) {
          context.sourceCode.markVariableAsUsed(name.name, node)
        }
      },
    }
  },
}

export default defineConfig([
  globalIgnores([
    'dist/',
    'dist-ssr/',
    'coverage/',
    'playwright-report/',
    'test-results/',
  ]),
  js.configs.recommended,
  {
    files: ['**/*.{ts,tsx}'],
    languageOptions: {
      parser: babelParser,
      parserOptions: {
        requireConfigFile: false,
        babelOptions: {
          babelrc: false,
          configFile: false,
          parserOpts: { plugins: ['typescript'] },
        },
      },
    },
    // TypeScript checks unresolved names, including type-only references.
    rules: { 'no-undef': 'off' },
  },
  {
    files: ['src/**/*.{ts,tsx}'],
    extends: [hooks.configs.flat.recommended],
    languageOptions: { globals: globals.browser },
  },
  {
    files: ['**/*.tsx'],
    extends: [refresh.configs.vite],
    plugins: { local: { rules: { 'jsx-uses-vars': jsxUsesVars } } },
    rules: { 'local/jsx-uses-vars': 'error' },
    languageOptions: {
      parserOptions: {
        babelOptions: {
          parserOpts: { plugins: ['typescript', 'jsx'] },
        },
      },
    },
  },
  {
    files: ['*.config.{js,ts}'],
    languageOptions: { globals: globals.node },
  },
  prettier,
])
