interface Blog {
  title: string;
  link: string;
}

export const blogs = [
  {
    title: "What is “Accessibility Supported” in WCAG, and what is its future?",
    link: "https://www.24a11y.com/2026/what-is-accessibility-supported-in-wcag-and-what-is-its-future/",
  },
  {
    title: "Web 標準動向",
    link: "https://zenn.dev/topics/cybozuwebstandards",
  },
  {
    title:
      "サイボウズにフロントエンドエンジニアとして新卒入社して1年が経ちました",
    link: "https://blog.cybozu.io/entry/2026/04/01/113000",
  },
  {
    title:
      "ウェブアクセシビリティ基盤委員会（WAIC）にてサイボウズメンバーはこんな活動をしています",
    link: "https://blog.cybozu.io/entry/2026/04/28/170000",
  },
  {
    title: "Web Sustainability Guidelinesを読む会",
    link: "https://zenn.dev/topics/cybozuwebstandards",
  },
  {
    title: "Rustでmini-gitを作った話",
    link: "https://trap.jp/post/2036/",
  },
  {
    title:
      "サイボウズのフロントエンドエンジニアの探究活動について全てをお話します",
    link: "https://blog.cybozu.io/entry/2025/08/19/113000",
  },
  {
    title: "横にスクロールできるテーブルの見出し固定",
    link: "https://blog.cybozu.io/entry/2026/07/29/130254",
  },
  {
    title: "25新卒エンジニア5人の内定者アルバイト体験記",
    link: "https://blog.cybozu.io/entry/2025/02/26/112000",
  },
  {
    title: "Referencing HTML elements inside Shadow DOM",
    link: "https://htmhell.dev/adventcalendar/2025/4/",
  },
  {
    title:
      "The struggle with the IME composition issue during form submit events",
    link: "https://www.htmhell.dev/adventcalendar/2026/3/",
  },
  {
    title: "2024年のa11y活動報告",
    link: "https://sizu.me/mehm8128/posts/vahz9skimne4",
  },
  {
    title: "技術書典16 traP TechBook執筆",
    link: "https://sizu.me/mehm8128/posts/mb6nidhor1v3",
  },
] as const satisfies Blog[];
