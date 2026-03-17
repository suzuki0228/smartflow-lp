---
description: コミット前の品質チェックルール
globs: ["**/*.ts", "**/*.tsx"]
---

# Pre-commit チェック

コミット前に以下を確認すること:

1. `npx tsc --noEmit` で型エラーがないこと
2. `npx next lint` で ESLint エラーがないこと
3. `"use client"` が不要なコンポーネントに付与されていないこと
4. `any` 型が使われていないこと
5. コンソールログ（`console.log`）が残っていないこと
6. 未使用の import がないこと
