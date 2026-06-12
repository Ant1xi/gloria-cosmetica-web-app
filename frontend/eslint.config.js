import js from '@eslint/js'
import globals from 'globals'
import reactHooks from 'eslint-plugin-react-hooks'
import reactRefresh from 'eslint-plugin-react-refresh'
import { defineConfig, globalIgnores } from 'eslint/config'

export default defineConfig([
  globalIgnores(['dist']),
  {
    files: ['**/*.{js,jsx}'],
    extends: [
      js.configs.recommended,
      reactHooks.configs.flat.recommended,
      reactRefresh.configs.vite,
    ],
    languageOptions: {
      globals: globals.browser,
      parserOptions: { ecmaFeatures: { jsx: true } },
    },
  },
  {
    // Efectos legítimos de data-fetching (setLoading/setError antes del fetch)
    // y de sincronización con la URL. La regla set-state-in-effect (nueva en
    // react-hooks v7) es demasiado estricta para estos patrones estándar; se
    // mantiene activa en el resto del código.
    files: ['src/hooks/**/*.js', 'src/pages/**/*.jsx'],
    rules: {
      'react-hooks/set-state-in-effect': 'off',
    },
  },
])
