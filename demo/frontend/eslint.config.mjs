module.exports = {
  extends: ['next/core-web-vitals'],
  ignorePatterns: ['.next/**', 'out/**', 'build/**', 'node_modules/**'],
  rules: {
    '@typescript-eslint/no-explicit-any': 'warn',
    '@typescript-eslint/no-unused-vars': ['warn', { argsIgnorePattern: '^_' }],
  },
};

