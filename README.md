# janjan's tech blog

https://www.janx2.info のソース。記事は `content/blog/<slug>/index.md` に Markdown で置き、Astro で静的サイトにして Cloudflare Workers（Static Assets）から配信する。

## 構成

| 役割 | 使っているもの |
| --- | --- |
| 生成 | Astro（静的出力）。記事は content collections で `content/blog` を読む |
| 配信 | Cloudflare Workers の Static Assets。Worker のコードは持たない（`wrangler.jsonc`） |
| ドメイン | `www.janx2.info` を Worker の Custom Domain として割り当てる |
| 転送 | `public/_redirects`（`/sitemap.xml` → `/sitemap-index.xml`） |

URL は `/<slug>/`、タグは `/tags/<tag>/`、フィードは `/rss.xml`。

## 開発

```sh
pnpm install
pnpm dev       # Astro の開発サーバー
pnpm preview   # ビルドして wrangler dev（本番と同じ workerd）で確認
pnpm deploy    # ビルドして Cloudflare にデプロイ
```

ホームディレクトリの `package.json` に別の `packageManager` があると corepack が止めるので、その環境では `COREPACK_ENABLE_STRICT=0` を付けて実行する。

## 記事を書く

`content/blog/<slug>/index.md` を作り、front matter に `title`・`date`・`tags` を書く。画像は同じディレクトリに置いて相対パスで参照する。
