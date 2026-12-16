import js from '@eslint/js'
import pluginVue from 'eslint-plugin-vue'
import globals from 'globals'

export default [
  { ignores: ['dist/**', 'node_modules/**'] },
  js.configs.recommended,
  ...pluginVue.configs['flat/recommended'],
  {
    languageOptions: {
      ecmaVersion: 'latest',
      sourceType: 'module',
      globals: { ...globals.browser }
    },
    rules: {
      // keep the existing single-word component names (Job, Jobs, Monitor, ...)
      'vue/multi-word-component-names': 'off'
    }
  },
  {
    files: ['test/**'],
    languageOptions: { globals: { ...globals.node } }
  }
]
