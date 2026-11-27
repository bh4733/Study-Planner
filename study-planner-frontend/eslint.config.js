// eslint.config.js — maximum-strictness React + TypeScript lint setup (ESLint 9 flat config)
import js from "@eslint/js";
import tseslint from "typescript-eslint";
import react from "eslint-plugin-react";
import reactHooks from "eslint-plugin-react-hooks";
import eslintReact from "@eslint-react/eslint-plugin";
import jsxA11y from "eslint-plugin-jsx-a11y";
import reactRefresh from "eslint-plugin-react-refresh";
import noUnneededEffect from "eslint-plugin-react-you-might-not-need-an-effect";
import globals from "globals";

// Every rule in the official react-hooks plugin (incl. React Compiler diagnostics), as errors.
const allReactHooksRules = Object.fromEntries(
  Object.keys(reactHooks.rules).map((name) => [`react-hooks/${name}`, "error"]),
);
// Internal/experimental rules that aren't meant to be enabled directly.
for (const name of ["hooks", "todo", "invariant", "fbt", "syntax", "rule-suppression", "memoized-effect-dependencies", "exhaustive-effect-dependencies", "memo-dependencies", "no-deriving-state-in-effects", "capitalized-calls", "component-hook-factories"]) {
  delete allReactHooksRules[`react-hooks/${name}`];
}

// @eslint-react re-implements some hooks rules; keep the official ones, turn off the duplicates.
const eslintReactHookDuplicates = Object.fromEntries(
  Object.keys(reactHooks.rules)
    .filter((name) => name in eslintReact.rules)
    .map((name) => [`@eslint-react/${name}`, "off"]),
);

export default tseslint.config(
  { ignores: ["dist", "build", "coverage", ".next", "node_modules", "*.config.{js,mjs,cjs,ts}"] },

  // ---- Base JS + TypeScript (type-aware: catches unhandled promises in handlers, etc.) ----
  js.configs.recommended,
  ...tseslint.configs.strictTypeChecked,
  ...tseslint.configs.stylisticTypeChecked,

  {
    files: ["**/*.{js,jsx,mjs,cjs,ts,tsx}"],
    languageOptions: {
      ecmaVersion: "latest",
      sourceType: "module",
      globals: { ...globals.browser },
      parserOptions: {
        projectService: true,
        tsconfigRootDir: import.meta.dirname,
        ecmaFeatures: { jsx: true },
      },
    },
    settings: {
      react: { version: "detect" },
      linkComponents: [{ name: "Link", linkAttribute: ["to", "href"] }],
    },
  },

  // ---- eslint-plugin-react: recommended + new JSX runtime + extra strict rules ----
  react.configs.flat.recommended,
  react.configs.flat["jsx-runtime"],
  {
    files: ["**/*.{jsx,tsx}"],
    rules: {
      // Bugs / correctness
      "react/jsx-no-leaked-render": ["error", { validStrategies: ["ternary", "coerce"] }],
      "react/jsx-no-constructed-context-values": "error",
      "react/no-unstable-nested-components": ["error", { allowAsProps: false }],
      "react/no-array-index-key": "error",
      "react/no-object-type-as-default-prop": "error",
      "react/jsx-no-useless-fragment": ["error", { allowExpressions: true }],
      "react/no-unused-prop-types": "error",
      "react/no-unused-state": "error",
      "react/no-access-state-in-setstate": "error",
      "react/no-this-in-sfc": "error",
      "react/no-invalid-html-attribute": "error",
      "react/no-namespace": "error",
      "react/void-dom-elements-no-children": "error",
      "react/button-has-type": "error",
      "react/iframe-missing-sandbox": "error",
      "react/jsx-no-script-url": "error",
      "react/no-danger": "error",
      "react/style-prop-object": "error",
      "react/checked-requires-onchange-or-readonly": "error",
      "react/forward-ref-uses-ref": "error",
      "react/hook-use-state": ["error", { allowDestructuredState: true }],
      "react/no-adjacent-inline-elements": "error",
      "react/jsx-key": ["error", { checkFragmentShorthand: true, checkKeyMustBeforeSpread: true, warnOnDuplicates: true }],
      "react/jsx-no-target-blank": ["error", { forbidReferrer: true, warnOnSpreadAttributes: true }],
      // Consistency / readability
      "react/jsx-pascal-case": "error",
      "react/jsx-boolean-value": ["error", "never"],
      "react/jsx-curly-brace-presence": ["error", { props: "never", children: "never", propElementValues: "always" }],
      "react/jsx-fragments": ["error", "syntax"],
      "react/self-closing-comp": "error",
      "react/function-component-definition": ["error", { namedComponents: ["function-declaration", "arrow-function"], unnamedComponents: "arrow-function" }],
      "react/jsx-handler-names": "error",
      "react/no-multi-comp": ["error", { ignoreStateless: true }],
      "react/prefer-stateless-function": "error",
      "react/prefer-es6-class": "error",
      "react/no-unknown-property": "error",
      // TypeScript already type-checks props
      "react/prop-types": "off",
      "react/require-default-props": "off",
    },
  },

  // ---- @eslint-react: every rule (type-aware), incl. DOM, web-API leaks, naming ----
  {
    ...eslintReact.configs["all-type-checked"],
    rules: Object.fromEntries(
      Object.keys(eslintReact.configs["all-type-checked"].rules).map((r) => [r, "error"]),
    ),
  },
  // Turn off eslint-plugin-react rules that @eslint-react now covers (avoids double reports)
  eslintReact.configs["disable-conflict-eslint-plugin-react"],
  {
    files: ["**/*.{jsx,tsx}"],
    rules: {
      // Promote the softer defaults to errors
      "@eslint-react/no-array-index-key": "error",
      "@eslint-react/no-unstable-context-value": "error",
      "@eslint-react/no-unstable-default-props": "error",
      "@eslint-react/jsx-no-useless-fragment": "error",
      "@eslint-react/no-unused-state": "error",
      "@eslint-react/no-duplicate-key": "error",
      "@eslint-react/web-api-no-leaked-event-listener": "error",
      "@eslint-react/web-api-no-leaked-interval": "error",
      "@eslint-react/web-api-no-leaked-timeout": "error",
      "@eslint-react/web-api-no-leaked-fetch": "error",
      "@eslint-react/web-api-no-leaked-resize-observer": "error",
      "@eslint-react/web-api-no-leaked-intersection-observer": "error",
      // Same check as react-hooks/static-components
      "@eslint-react/no-nested-component-definitions": "off",
      // Official react-hooks plugin below is the source of truth for these
      ...eslintReactHookDuplicates,
    },
  },

  // ---- Official hooks plugin: every rule, including React Compiler checks ----
  {
    plugins: { "react-hooks": reactHooks },
    rules: allReactHooksRules,
  },

  // ---- "You might not need an effect" anti-patterns ----
  noUnneededEffect.configs.strict,

  // ---- Accessibility (strict) ----
  jsxA11y.flatConfigs.strict,

  // ---- Fast refresh safety (Vite/Next: only export components from component files) ----
  {
    files: ["**/*.{jsx,tsx}"],
    plugins: { "react-refresh": reactRefresh },
    rules: { "react-refresh/only-export-components": ["error", { allowConstantExport: true }] },
  },

  // ---- Extra core rules that catch React-adjacent bugs ----
  {
    rules: {
      "no-console": ["error", { allow: ["warn", "error"] }],
      "no-param-reassign": ["error", { props: true }],
      "no-nested-ternary": "error",
      eqeqeq: ["error", "always"],
      "@typescript-eslint/no-misused-promises": ["error", { checksVoidReturn: { attributes: true } }],
      "@typescript-eslint/no-floating-promises": "error",
      "@typescript-eslint/strict-boolean-expressions": ["error", { allowNullableBoolean: true, allowNullableString: false, allowNumber: false }],
      "@typescript-eslint/switch-exhaustiveness-check": "error",
      "@typescript-eslint/consistent-type-imports": "error",
    },
  },

  // ---- Adjustments for a plain JavaScript project ----
  // The no-unsafe-* rules report every use of a value typed `any`. In JavaScript
  // with no type annotations, every prop and every fetch() result is `any`, so
  // these rules would flag nearly every line and could only be satisfied by
  // converting the project to TypeScript. All other type-aware rules stay on.
  {
    files: ["src/**/*.{js,jsx}"],
    rules: {
      "@typescript-eslint/no-unsafe-assignment": "off",
      "@typescript-eslint/no-unsafe-member-access": "off",
      "@typescript-eslint/no-unsafe-call": "off",
      "@typescript-eslint/no-unsafe-argument": "off",
      "@typescript-eslint/no-unsafe-return": "off",
    },
  },

  // Config files (vite.config.js etc.) are outside tsconfig.json, so no type-aware rules there.
  // Everything in src/ is covered by tsconfig.json and gets the full type-aware checks.
  { files: ["*.{js,mjs,cjs}"], ...tseslint.configs.disableTypeChecked },
);
