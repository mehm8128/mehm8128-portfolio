/**
 * 複数の記事からなる連載。/blog の「Series」に、この配列の順で表示する。
 */
interface Series {
  title: string;
  url: string;
  /** 外部サイトに掲載された連載の掲載先。外部の連載では必ず指定する */
  publisher?: string;
}

export const series = [
  {
    title: "Web 標準動向",
    url: "https://zenn.dev/topics/cybozuwebstandards",
    publisher: "Zenn",
  },
  {
    title: "Web Sustainability Guidelinesを読む会",
    url: "https://zenn.dev/p/wsgj",
    publisher: "Zenn",
  },
  {
    title: "Advent Calendar 2026 - Accessibility Supported",
    url: "/adv2026-as/",
  },
  {
    title: "Advent Calendar 2025 - Web Components",
    url: "/adv2025-wc/",
  },
  {
    title: "Advent Calendar 2024 - React Aria",
    url: "/adv2024-reactaria/",
  },
] as const satisfies Series[];
