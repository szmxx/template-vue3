// eslint.config.mjs
import antfu from '@antfu/eslint-config'
import eslintrcAutoImport from './.eslintrc-auto-import.json' with { type: 'json' }

export default antfu({
  languageOptions: {
    globals: eslintrcAutoImport?.globals,
  },
  // 方法1: 完全禁用 no-console 规则
  rules: {
    'no-console': 'off',
  },
})
