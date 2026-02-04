import { defineConfig, globalIgnores } from "eslint/config";
import nextVitals from "eslint-config-next/core-web-vitals";

const eslintConfig = defineConfig([
  ...nextVitals,
  // TypeScript ESLint 비활성화
  // Override default ignores of eslint-config-next.
  globalIgnores([
    // Default ignores of eslint-config-next:
    ".next/**",
    "out/**",
    "build/**",
    "next-env.d.ts",
    "**/*.css", // 모든 CSS 파일에 대한 린트 검사 제외
    "**/*.ts",  // TypeScript 파일 린트 제외
    "**/*.tsx", // TypeScript React 파일 린트 제외
  ]),
]);

export default eslintConfig;
