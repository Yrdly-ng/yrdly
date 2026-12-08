import { describe, expect, it } from "vitest";
import { rowToArticle } from "./blog-posts";

const base = {
  slug: "a-post",
  title: "A post",
  excerpt: "An excerpt that is long enough.",
  category: "Community",
  read_time: "4 min read",
  cover_image: "/images/market.jpg",
  author_name: "The YRDLY Team",
  author_role: "Editorial",
  intro: "An introduction that is long enough to count.",
  conclusion: "A conclusion that is long enough.",
  published_at: "2026-12-07T23:30:00Z",
};

describe("rowToArticle", () => {
  it("maps a database row to the public article shape", () => {
    const a = rowToArticle({
      ...base,
      sections: [{ heading: "H", body: ["one", "two"], keyTakeaway: "K" }],
    });
    expect(a.readTime).toBe("4 min read");
    expect(a.author.name).toBe("The YRDLY Team");
    expect(a.content.sections).toEqual([{ heading: "H", body: ["one", "two"], keyTakeaway: "K" }]);
    // 23:30 UTC is already the next day in Lagos (UTC+1)
    expect(a.publishedAt).toBe("December 8, 2026");
  });

  it("drops malformed or empty sections instead of breaking the page", () => {
    const a = rowToArticle({
      ...base,
      sections: [null, { heading: "", body: ["x"] }, { heading: "No body", body: [] }, { heading: "Ok", body: ["fine", 7] }, "nope"],
    });
    expect(a.content.sections).toEqual([{ heading: "Ok", body: ["fine"] }]);
  });

  it("tolerates a non-array sections value", () => {
    expect(rowToArticle({ ...base, sections: { a: 1 } }).content.sections).toEqual([]);
  });
});
