/**
 * トップページの「Featured Posts」に載せる記事・連載のURL。表示したい順に並べる。
 * このサイトの記事（`/blog/<id>/`）、`externalPosts.ts` の外部記事、`series.ts` の連載のどれでも指定できる。
 * 一覧に存在しないURL（下書きを含む）を指定するとビルドエラーになる。
 */
export const featuredUrls = [
  "https://www.24a11y.com/2026/what-is-accessibility-supported-in-wcag-and-what-is-its-future/",
  "/blog/as2026/",
  "/adv2026-as/",
  "https://zenn.dev/topics/cybozuwebstandards",
  "https://blog.cybozu.io/entry/2026/04/28/170000",
  "https://zenn.dev/p/wsgj",
] as const satisfies string[];
