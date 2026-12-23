type YouTubeOEmbed = {
  title: string;
  author_name: string;
  thumbnail_url: string;
};

/** 動画IDごとのoEmbedの取得結果 */
export const youtubeOEmbeds = new Map<string, YouTubeOEmbed>();

/**
 * Cloudflareのビルド環境からYouTubeのOGPを取得すると動画情報のないページが返ってくるため、
 * リンクカードの生成より前にoEmbed APIでタイトルとサムネイルを取得しておき、ogTransformerで差し替えられるようにする。
 */
export function remarkPrefetchYouTubeOEmbed() {
  return async (tree: unknown) => {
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
