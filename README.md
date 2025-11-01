# AI Component Frontend

## 概要

このプロジェクトは、AI（大規模言語モデル）を活用してUIコンポーネントを効率的に組み立て、高品質なフロントエンド開発を実現することを目的としたテンプレートです。

`plan.md` に記載されている計画に基づき、UIコンポーネントのドキュメント化と、AIによるページ生成の実験を進めています。

## 主な使用技術

- Next.js
- TypeScript
- Tailwind CSS
- Shadcn/ui
- Storybook

## 開発環境のセットアップ

1.  **依存関係のインストール:**

    ```bash
    npm install
    ```

## フロントエンドの動かし方

### 開発サーバーの起動

以下のコマンドを実行すると、Next.jsの開発サーバーが起動します。

```bash
npm run dev
```

起動後、ブラウザで [http://localhost:3000](http://localhost:3000) を開いてください。

### Storybookの起動

コンポーネントのドキュメントやUIの確認はStorybookで行います。

```bash
npm run storybook
```

起動後、ブラウザで [http://localhost:6006](http://localhost:6006) を開いてください。