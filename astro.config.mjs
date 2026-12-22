// @ts-check

import { setDefaultAutoSelectFamilyAttemptTimeout } from "node:net";
import mdx from "@astrojs/mdx";
import sitemap from "@astrojs/sitemap";
import { defineConfig } from "astro/config";
import { rehypeHeadingIds } from "@astrojs/markdown-remark";
import rehypeAutolinkHeadings from "rehype-autolink-headings";
import remarkCallout from "@r4ai/remark-callout";
import react from "@astrojs/react";
import { remarkLinkCardWithConcurrencyLimit } from "./src/functions/remarkLinkCardWithConcurrencyLimit.ts";
import { rehypeRemoveFootnoteLabel } from "./src/functions/rehypeRemoveFootnoteLabel.ts";
import { rehypeCollapsibleTocIfHeadingExists } from "./src/functions/rehypeCollapsibleTocIfHeadingExists.ts";

// Node.jsはIPv4/IPv6の接続試行を既定では250msで打ち切って次のアドレスに切り替える。
// ビルド中はイベントループが混み合うため、IPv6が使えない環境（WSLなど）ではIPv4の接続も打ち切られ、
// リンクカードのOGP取得がETIMEDOUTで失敗してしまうので、猶予を延ばす。
setDefaultAutoSelectFamilyAttemptTimeout(1000);

// https://astro.build/config
export default defineConfig({
  site: "https://weblog.hm8128.me",
  integrations: [mdx(), sitemap(), react()],
  // アドベントカレンダーの一覧は /blog の「Series」に統合した
  redirects: {
    "/adv": "/blog/#series",
  },

  markdown: {
    remarkPlugins: [
      remarkCallout,
      [
        remarkLinkCardWithConcurrencyLimit,
        {
          ogTransformer: (
            /** @type {import("remark-link-card-plus").OgData} */ ogData,
          ) => {
            return {
              ...ogData,
              title: ogData.title?.replace(/</g, "&#x3C;"),
              description: ogData.description?.replace(/</g, "&#x3C;"),
            };
          },
        },
      ],
    ],
    rehypePlugins: [
      rehypeRemoveFootnoteLabel,
      // Astroの自動id付与はrehypeが走った後なので、先にidを付与してからautolinkを使う必要がある
      rehypeHeadingIds,
      [
        rehypeAutolinkHeadings,
        {
          behavior: "wrap",
          content: {
            type: "element",
            tagName: "span",
            properties: { class: "icon-link" },
            children: [
              {
                type: "text",
                value: " #",
              },
            ],
          },
        },
      ],
      rehypeCollapsibleTocIfHeadingExists,
    ],
  },
});
