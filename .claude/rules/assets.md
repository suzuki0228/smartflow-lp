---
description: 画像・アセット管理のルール
globs: ["public/**/*", "src/**/*.tsx"]
---

# アセット管理ルール

- 画像は `public/` ディレクトリに配置する
- 画像の参照には `next/image` コンポーネントを使用する（`<img>` タグ禁止）
- `width` と `height` を必ず指定する（CLS 防止）
- `alt` テキストを必ず設定する（空文字列は装飾画像のみ許可）
- SVG アイコンは React コンポーネントとして import するか、`public/` に配置して参照する
- 大きな画像は WebP / AVIF フォーマットを優先する
