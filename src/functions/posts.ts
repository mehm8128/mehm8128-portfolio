import { getCollection } from "astro:content";
import { externalPosts } from "../content/externalPosts";
import { featuredUrls } from "../content/profile/featured";
import { series } from "../content/series";

export interface PostEntry {
  type: "post";
  title: string;
  url: string;
  publishedDate: Date;
  description?: string;
  /** 外部サイトに掲載された記事の掲載先 */
  publisher?: string;
  lang?: string;
}

export interface SeriesEntry {
  type: "series";
  title: string;
  url: string;
  startDate: Date;
  /** 継続中の連載では未定義 */
  endDate?: Date;
  postCount?: number;
  description?: string;
  /** 外部サイトに掲載された連載の掲載先 */
  publisher?: string;
}

export type Entry = PostEntry | SeriesEntry;

/** このサイトの記事と外部記事を、公開日の新しい順に返す */
export async function getPosts(): Promise<PostEntry[]> {
  const internalPosts = (await getCollection("blog")).map(
    (post): PostEntry => ({
      type: "post",
      title: post.data.title,
      url: `/blog/${post.id}/`,
      publishedDate: post.data.publishedDate,
      description: post.data.description,
    }),
  );
  const external = externalPosts.map((post): PostEntry => ({
    type: "post",
    ...post,
    publishedDate: new Date(post.publishedDate),
  }));

  return [...internalPosts, ...external].toSorted(
    (a, b) => b.publishedDate.valueOf() - a.publishedDate.valueOf(),
  );
}

/** 連載を、開始日の新しい順に返す */
export async function getSeries(): Promise<SeriesEntry[]> {
  const entries = await Promise.all(
    series.map(async (item): Promise<SeriesEntry | undefined> => {
      if (!("collection" in item)) {
        return {
          type: "series",
          ...item,
          startDate: new Date(item.startDate),
        };
      }

      const posts = await getCollection(item.collection);
      if (posts.length === 0) {
        return undefined;
      }
      const dates = posts.map((post) => post.data.publishedDate.valueOf());
      return {
        type: "series",
        title: item.title,
        url: item.url,
        startDate: new Date(Math.min(...dates)),
        endDate: new Date(Math.max(...dates)),
        postCount: posts.length,
      };
    }),
  );

  return entries
    .filter((entry) => entry !== undefined)
    .toSorted((a, b) => b.startDate.valueOf() - a.startDate.valueOf());
}

const normalizeUrl = (url: string) => url.replace(/\/$/, "");

/** `featuredUrls` に指定された記事・連載を、指定された順に返す */
export async function getFeaturedEntries(): Promise<Entry[]> {
  const entries: Entry[] = [...(await getPosts()), ...(await getSeries())];
  const entryByUrl = new Map(
    entries.map((entry) => [normalizeUrl(entry.url), entry]),
  );

  return featuredUrls.map((url) => {
    const entry = entryByUrl.get(normalizeUrl(url));
    if (entry === undefined) {
      throw new Error(
        `featuredUrls に指定された ${url} が、記事・連載の一覧に見つかりません`,
      );
    }
    return entry;
  });
}
