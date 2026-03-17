---
description: Tailwind CSS コンポーネント作成時のルール
globs: ["src/components/**/*.tsx"]
---

# Tailwind コンポーネントルール

- 色はカスタムテーマ変数を使用する（`bg-primary`, `text-accent` など）。`bg-blue-500` のようなハードコードは禁止
- レスポンシブはモバイルファーストで記述する（デフォルト = モバイル、`md:` 以上でデスクトップ調整）
- コンポーネントはアロー関数 + named export で定義する
- `"use client"` はアニメーションやインタラクションがあるコンポーネントにのみ付与する
- aria 属性を必ず付与する（`aria-label`, `role` など）
- Framer Motion の `motion` コンポーネントには `prefers-reduced-motion` の考慮を入れる
