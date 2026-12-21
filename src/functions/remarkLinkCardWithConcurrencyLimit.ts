import remarkLinkCard from "remark-link-card-plus";

type RemarkLinkCard = typeof remarkLinkCard;

/**
 * 同時にリンクカードを生成する記事数の上限。
 * 増やすとビルドは速くなるが、OGP取得のタイムアウトが起きやすくなる。
 */
const MAX_CONCURRENT_FILES = 4;

let runningCount = 0;
const waitingQueue: (() => void)[] = [];

async function runWithLimit<T>(task: () => Promise<T>): Promise<T> {
  if (runningCount < MAX_CONCURRENT_FILES) {
    runningCount++;
  } else {
    // 空いた枠は終了した処理からそのまま引き継ぐので、ここではカウントしない
    await new Promise<void>((resolve) => waitingQueue.push(resolve));
  }
  try {
    return await task();
  } finally {
    const next = waitingQueue.shift();
    if (next) {
      next();
    } else {
      runningCount--;
    }
  }
}

/**
 * remark-link-card-plusは記事内の全リンクのOGPを並列で取得し、さらにAstroは複数の記事を並列で処理する。
 * そのためビルド時に数百件のリクエストが同時に発生し、大半がタイムアウトしてリンクカードが壊れてしまう。
 * 同時に処理する記事数を制限することで、リクエストの同時実行数を抑える。
 */
export const remarkLinkCardWithConcurrencyLimit: RemarkLinkCard = function (
  ...parameters
) {
  const transformer = remarkLinkCard.apply(this, parameters);
  if (!transformer) {
    return;
  }
  // unifiedは引数の数で完了コールバックを要求するか判定するため、(tree, file)の2引数のみを受け取る
  return (tree, file) =>
    runWithLimit(async () => {
      const result = await transformer(tree, file, () => {});
      if (result instanceof Error) {
        throw result;
      }
      return result;
    });
};
