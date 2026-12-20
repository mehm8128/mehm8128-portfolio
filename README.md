# mehm8128 のポートフォリオ

## デプロイ

Cloudflare Workers（Static Assets）の Workers Builds（Git 連携）でビルド・デプロイしています。Worker の設定は `wrangler.json` に、ビルド設定は Cloudflare ダッシュボードの **Settings > Build** にあります。

| 項目            | 値                          |
| --------------- | --------------------------- |
| Build command   | `pnpm build`                |
| Deploy command  | `pnpm dlx wrangler deploy`  |
| Preview command | `pnpm dlx wrangler preview` |

`package.json` の `devEngines` で pnpm を強制しているため、`npx` ではなく `pnpm dlx` で wrangler を実行します。
