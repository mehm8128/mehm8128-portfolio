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

// Cloudflareのビルド環境からYouTubeのOGPを取得すると動画情報のないページが返ってくるため、
// 事前にoEmbed APIでタイトルとサムネイルを取得しておき、ogTransformerで差し替える。
/** @type {Map<string, { title: string, author_name: string, thumbnail_url: string }>} */
const youtubeOEmbeds = new Map();
function remarkPrefetchYouTubeOEmbed() {
  return async (/** @type {unknown} */ tree) => {
    const matches = JSON.stringify(tree).matchAll(
      /youtube\.com\/watch\?v=([\w-]+)/g,
    );
    const videoIds = new Set(Array.from(matches, (match) => match[1]));
    await Promise.all(
      [...videoIds].map(async (videoId) => {
        const response = await fetch(
          `https://www.youtube.com/oembed?url=https://youtu.be/${videoId}`,
        ).catch(() => undefined);
        if (response?.ok) {
          youtubeOEmbeds.set(videoId, await response.json());
        }
      }),
    );
  };
}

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
      remarkPrefetchYouTubeOEmbed,
      [
        remarkLinkCardWithConcurrencyLimit,
        {
          ogTransformer: (
            /** @type {import("remark-link-card-plus").OgData} */ ogData,
            /** @type {URL} */ url,
          ) => {
            const oEmbed = youtubeOEmbeds.get(url.searchParams.get("v") ?? "");
            const og =
              oEmbed && ogData.title !== oEmbed.title
                ? {
                    ...ogData,
                    title: oEmbed.title,
                    description: oEmbed.author_name,
                    imageUrl: oEmbed.thumbnail_url,
                  }
                : ogData;
            return {
              ...og,
              title: og.title?.replace(/</g, "&#x3C;"),
              description: og.description?.replace(/</g, "&#x3C;"),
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
