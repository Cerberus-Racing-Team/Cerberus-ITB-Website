import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";
import nextTs from "eslint-config-next/typescript";

const eslintConfig = defineConfig([
  ...nextVitals,
  ...nextTs,
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    // Obsidian config and third-party plugin code inside the vault.
    "docs/vault/.obsidian/**",
    // Draco decoder copied as-is from three/examples/jsm/libs/draco/gltf (minified third-party code).
    "public/draco/**",
  ]),
]);

export default eslintConfig;
