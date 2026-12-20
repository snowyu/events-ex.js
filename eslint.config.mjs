import antfu from '@antfu/eslint-config'
import eslintConfigPrettier from 'eslint-config-prettier/flat'
import tsdoc from 'eslint-plugin-tsdoc'

export default antfu(
  {
    ignores: ['web', 'docs', 'coverage', 'lib'],
  },
  {
    plugins: { tsdoc },
    rules: {
      'tsdoc/syntax': 'off',
      'no-cond-assign': 'off',
      'max-statements-per-line': ['error', { max: 3 }],
      'prefer-rest-params': 'off',
      'no-prototype-builtins': 'off',
      'prefer-spread': 'off',
      'prefer-arrow-callback': 'off',
      'n/prefer-global/buffer': 'off',
      'unicorn/prefer-includes': 'off',
      'prefer-template': 'off',
      'ts/no-this-alias': 'off',
      'ts/no-invalid-this': 'off',
      'prefer-exponentiation-operator': 'off',
      // 以下规则与代码库现有风格冲突（ES5 兼容写法、单行 if 等），按现状关闭
      'antfu/if-newline': 'off',
      'antfu/curly': 'off',
      'antfu/consistent-list-newline': 'off',
      'perfectionist/sort-imports': 'off',
      'perfectionist/sort-named-imports': 'off',
      'perfectionist/sort-exports': 'off',
      'e18e/prefer-object-has-own': 'off',
      'e18e/prefer-nullish-coalescing': 'off',
      'no-var': 'off',
      'vars-on-top': 'off',
      'unicorn/prefer-number-properties': 'off',
      'unicorn/new-for-builtins': 'off',
      'unicorn/error-message': 'off',
      'prefer-promise-reject-errors': 'off',
      'dot-notation': 'off',
      'ts/dot-notation': 'off',
      'ts/no-unsafe-function-type': 'off',
      'object-shorthand': 'off',
      'style/object-shorthand': 'off',
    },
  },
  eslintConfigPrettier,
)
