import { rehypeCollapsibleToc } from "@mehm8128/rehype-toc";

type Root = Parameters<ReturnType<typeof rehypeCollapsibleToc>>[0];
type HastNode = Root | Root["children"][number];

/**
 * 見出し（h2〜h6）がある場合のみ目次を挿入するrehypeプラグイン。
 * @mehm8128/rehype-toc は見出しがなくても空の目次を挿入してしまうため、それを防ぐ。
 */
export function rehypeCollapsibleTocIfHeadingExists() {
  const insertToc = rehypeCollapsibleToc();
  return (tree: Root) => {
    if (hasHeading(tree)) {
      insertToc(tree);
    }
  };
}

function hasHeading(node: HastNode): boolean {
  if (node.type === "element" && /^h[2-6]$/.test(node.tagName)) {
    return true;
  }
  return "children" in node && node.children.some(hasHeading);
}
