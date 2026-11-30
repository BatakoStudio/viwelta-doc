# Viwelta ドキュメントサイト

Docusaurus Classic / React / TypeScript。Node.js 24 と npm を使用します。
このディレクトリを独立したサイトのルートとして扱います。

## 開発

```sh
npm ci
npm start
```

## 検証

```sh
npm run typecheck
npm run build
npm run serve
```

## 編集

- `docs/`: 開発中のガイド（メニューでは「開発中」）。
- `versioned_docs/version-1.0/`: 現行の 1.0 ガイド。現在はひな形です。
- `src/pages/`: トップ、サポート、プライバシーポリシー。バージョン管理から独立。
- `src/css/custom.css`: Classic テーマの色など。
- `static/img/`: 共通画像。操作画像はガイドの隣に置き、相対パスで参照します。

新しい版は `docs/` を編集してから `npm run docusaurus -- docs:version 1.1` で保存します。
その際、`docusaurus.config.ts` の `lastVersion` と `versions` を更新してください。
文言修正のみなら、対象の `versioned_docs/` を直接修正できます。

## Cloudflare Pages

- リポジトリのルートがこのフォルダならルート設定は空欄。
- 親リポジトリを接続する場合はルートディレクトリを `site` に設定。
- ビルドコマンド: `npm run build`
- 出力ディレクトリ: `build`
- Node.js: 24（必要に応じて `NODE_VERSION=24` を設定）
- 公開先決定後に環境変数 `SITE_URL` を本番のオリジンに設定。
  未設定時の `https://example.com` は仮値です。

## 公開前に必要なこと

問い合わせ先、正式なプライバシーポリシー、スクリーンショットと手順、
公開先・サイトアイコンを確定してください。現状のページは申請用の完成版ではありません。
アクセス解析・外部検索・問い合わせフォームは導入していません。

## 依存パッケージの確認

初期導入時の `npm audit` で間接依存に脆弱性が報告されています。
公開前に最新版の修正状況と影響範囲を確認してください。
`npm audit fix --force` は Docusaurus を旧版へ変更する提案を含むため適用していません。
