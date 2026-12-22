/**
 * このサイト以外に掲載した記事。/blog の「Posts」にこのサイトの記事と並べて表示する。
 * 連載（複数記事のまとまり）は `series.ts` に追加する。
 */
interface ExternalPost {
  title: string;
  url: string;
  /** 掲載先のサイト名 */
  publisher: string;
  /** 公開日（YYYY-MM-DD） */
  publishedDate: string;
  /** タイトルが日本語以外の場合に指定する */
  lang?: string;
}

export const externalPosts = [
  {
    title: "What is “Accessibility Supported” in WCAG, and what is its future?",
    url: "https://www.24a11y.com/2026/what-is-accessibility-supported-in-wcag-and-what-is-its-future/",
    publisher: "24 Accessibility",
    publishedDate: "2026-12-02",
    lang: "en",
  },
  {
    title:
      "The struggle with the IME composition issue during form submit events",
    url: "https://www.htmhell.dev/adventcalendar/2026/3/",
    publisher: "HTMHell",
    publishedDate: "2026-12-03",
    lang: "en",
  },
  {
    title: "横にスクロールできるテーブルの見出し固定",
    url: "https://blog.cybozu.io/entry/2026/07/29/130254",
    publisher: "Cybozu Inside Out",
    publishedDate: "2026-07-29",
  },
  {
    title:
      "ウェブアクセシビリティ基盤委員会（WAIC）にてサイボウズメンバーはこんな活動をしています",
    url: "https://blog.cybozu.io/entry/2026/04/28/170000",
    publisher: "Cybozu Inside Out",
    publishedDate: "2026-04-28",
  },
  {
    title:
      "サイボウズにフロントエンドエンジニアとして新卒入社して1年が経ちました",
    url: "https://blog.cybozu.io/entry/2026/04/01/113000",
    publisher: "Cybozu Inside Out",
    publishedDate: "2026-04-01",
  },
  {
    title: "Referencing HTML elements inside Shadow DOM",
    url: "https://htmhell.dev/adventcalendar/2025/4/",
    publisher: "HTMHell",
    publishedDate: "2025-12-04",
    lang: "en",
  },
  {
    title:
      "サイボウズのフロントエンドエンジニアの探究活動について全てをお話します",
    url: "https://blog.cybozu.io/entry/2025/08/19/113000",
    publisher: "Cybozu Inside Out",
    publishedDate: "2025-08-19",
  },
  {
    title: "25新卒エンジニア5人の内定者アルバイト体験記",
    url: "https://blog.cybozu.io/entry/2025/02/26/112000",
    publisher: "Cybozu Inside Out",
    publishedDate: "2025-02-26",
  },
  {
    title: "2024年のa11y活動報告",
    url: "https://sizu.me/mehm8128/posts/vahz9skimne4",
    publisher: "しずかなインターネット",
    publishedDate: "2024-12-11",
  },
  {
    title: "技術書典16 traP TechBook執筆",
    url: "https://sizu.me/mehm8128/posts/mb6nidhor1v3",
    publisher: "しずかなインターネット",
    publishedDate: "2024-05-27",
  },
  {
    title: "Rustでmini-gitを作った話",
    url: "https://trap.jp/post/2036/",
    publisher: "traP",
    publishedDate: "2024-01-06",
  },
] as const satisfies ExternalPost[];
