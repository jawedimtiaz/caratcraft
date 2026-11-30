import js from "@eslint/js";
import tsPlugin from "typescript-eslint";

export default [
  js.configs.recommended,
  ...tsPlugin.configs.recommended,
  {
    ignores: [
      "build/**",
      "bundled/**",
      ".react-router/**",
      ".wrangler/**",
      "dist/**",
      "node_modules/**",
      "worker-configuration.d.ts",
      "*.config.*",
    ],
  },
  {
    files: ["scripts/**/*.mjs"],
    languageOptions: {
      globals: {
        Buffer: "readonly",
        console: "readonly",
        process: "readonly",
      },
    },
    // The asset generator intentionally reassigns its per-branch output value;
    // keep this legacy script lintable while it is refactored separately.
    rules: { "no-useless-assignment": "off" },
  },
  {
    rules: {
      "@typescript-eslint/no-explicit-any": "warn",
      "@typescript-eslint/no-empty-object-type": "off",
      "@typescript-eslint/no-unused-vars": [
        "warn",
        { argsIgnorePattern: "^_", varsIgnorePattern: "^_" },
      ],
    },
  },
];
