import type { CollectionKey } from "astro:content";

/**
 * 複数の記事からなる連載。/blog の「Series」に表示する。
 * このサイトの連載は `collection` を指定すると、期間と記事数をコレクションから算出する。
 */
interface InternalSeries {
  title: string;
  url: string;
  collection: CollectionKey;
  description?: string;
}

interface ExternalSeries {
  title: string;
  url: string;
  /** 掲載先のサイト名 */
  publisher: string;
  description?: string;
  /** 連載の開始日（YYYY-MM-DD） */
  startDate: string;
}

export const series = [
  {
    title: "Advent Calendar 2026 - Accessibility Supported",
    url: "/adv2026-as/",
    collection: "adv2026",
  },
  {
    title: "Advent Calendar 2025 - Web Components",
    url: "/adv2025-wc/",
    collection: "adv2025",
  },
  {
    title: "Advent Calendar 2024 - React Aria",
    url: "/adv2024-reactaria/",
    collection: "adv2024",
  },
  {
    title: "Web 標準動向",
    url: "https://zenn.dev/topics/cybozuwebstandards",
    publisher: "Zenn",
    description: "サイボウズで毎月Web標準の動向をまとめている連載（共同執筆）",
    startDate: "2025-09-30",
  },
  {
    title: "Web Sustainability Guidelinesを読む会",
    url: "https://zenn.dev/p/wsgj",
    publisher: "Zenn",
    description:
      "Web Sustainability Guidelinesを読み進める勉強会の記録（共同執筆）",
    startDate: "2026-07-21",
  },
] as const satisfies (InternalSeries | ExternalSeries)[];
