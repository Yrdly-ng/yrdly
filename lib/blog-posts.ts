import { getPublicDiscoveryClient } from "./public-discovery";
import { BLOG_ARTICLES, type BlogArticle } from "../app/blog/articles-data";

type BlogRow = {
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  read_time: string;
  cover_image: string;
  author_name: string;
  author_role: string;
  intro: string;
  sections: unknown;
  conclusion: string;
  published_at: string;
};

const COLUMNS =
  "slug,title,excerpt,category,read_time,cover_image,author_name,author_role,intro,sections,conclusion,published_at";

function formatDate(iso: string): string {
  return new Date(iso).toLocaleDateString("en-US", {
    month: "long",
    day: "numeric",
    year: "numeric",
    timeZone: "Africa/Lagos",
  });
}

function cleanSections(value: unknown): BlogArticle["content"]["sections"] {
  if (!Array.isArray(value)) return [];
  return value.flatMap((item) => {
    if (!item || typeof item !== "object") return [];
    const { heading, body, keyTakeaway } = item as Record<string, unknown>;
    if (typeof heading !== "string" || !Array.isArray(body)) return [];
    const paragraphs = body.filter((p): p is string => typeof p === "string" && p.trim() !== "");
    if (!heading.trim() || paragraphs.length === 0) return [];
    return [
      {
        heading,
        body: paragraphs,
        ...(typeof keyTakeaway === "string" && keyTakeaway.trim() ? { keyTakeaway } : {}),
      },
    ];
  });
}

export function rowToArticle(row: BlogRow): BlogArticle {
  return {
    slug: row.slug,
    title: row.title,
    excerpt: row.excerpt,
    category: row.category,
    readTime: row.read_time,
    publishedAt: formatDate(row.published_at),
    author: { name: row.author_name, role: row.author_role, avatar: "/images/yardly-logo.svg" },
    coverImage: row.cover_image,
    content: { intro: row.intro, sections: cleanSections(row.sections), conclusion: row.conclusion },
  };
}

/**
 * Published CMS posts (newest first). Never throws: if the database is
 * unreachable or in maintenance the site keeps working from the built-in articles.
 */
export async function getCmsArticles(): Promise<BlogArticle[]> {
  try {
    const client = getPublicDiscoveryClient();
    if (!client) return [];
    const { data, error } = await client
      .from("blog_posts")
      .select(COLUMNS)
      .eq("status", "published")
      .lte("published_at", new Date().toISOString())
      .order("published_at", { ascending: false })
      .limit(200)
      .abortSignal(AbortSignal.timeout(6000));
    if (error || !data) return [];
    return (data as BlogRow[]).map(rowToArticle);
  } catch {
    return [];
  }
}

/** CMS posts first, then the built-in articles; a CMS post replaces a built-in one with the same slug. */
export async function getAllArticles(): Promise<BlogArticle[]> {
  const cms = await getCmsArticles();
  const slugs = new Set(cms.map((a) => a.slug));
  return [...cms, ...BLOG_ARTICLES.filter((a) => !slugs.has(a.slug))];
}

export async function getArticle(slug: string): Promise<BlogArticle | undefined> {
  return (await getAllArticles()).find((a) => a.slug === slug);
}
