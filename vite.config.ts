import babel from '@rolldown/plugin-babel'
import tailwindcss from '@tailwindcss/vite'
import react, { reactCompilerPreset } from '@vitejs/plugin-react'
import { defineConfig, lazyPlugins } from 'vite-plus'

export default defineConfig({
  plugins: lazyPlugins(() => [
    react(),
    babel({ presets: [reactCompilerPreset()] }),
    tailwindcss(),
  ]),
  resolve: {
    tsconfigPaths: true,
  },
  server: {
    port: 3000,
  },
  preview: {
    port: 3000,
  },
  fmt: {
    ignorePatterns: ['dist/**', 'test-results/**', 'playwright-report/**'],
    trailingComma: 'all',
    semi: false,
    tabWidth: 2,
    singleQuote: true,
    printWidth: 80,
    arrowParens: 'always',
    sortTailwindcss: {
      stylesheet: './src/index.css',
    },
  },
  lint: {
    plugins: ['oxc', 'typescript', 'unicorn', 'react'],
    jsPlugins: [{ name: 'vite-plus', specifier: 'vite-plus/oxlint-plugin' }],
    categories: {
      correctness: 'error',
    },
    env: {
      browser: true,
    },
    ignorePatterns: ['dist/**', 'test-results/**', 'playwright-report/**'],
    rules: {
      'react/rules-of-hooks': 'error',
      'react/exhaustive-deps': 'warn',
      'vite-plus/prefer-vite-plus-imports': 'error',
    },
    options: {
      typeAware: true,
      typeCheck: true,
    },
  },
})
