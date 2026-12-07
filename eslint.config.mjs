import js from "@eslint/js";
import globals from "globals";
import { defineConfig } from "eslint/config";

export default defineConfig([
  { files: ["**/*.{js,mjs,cjs}"], 
    plugins: { js },
    extends: ["js/recommended"], 
    languageOptions: { globals: globals.node },
    rules: {
      "semi": ["off"],
      "for-direction": "error",
      "no-dupe-keys": "warn",
      "func-style": ["error", "declaration", { "allowArrowFunctions": true }],
      "no-inline-comments": "error"
    }
  },
]);
