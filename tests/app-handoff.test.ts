import { describe, expect, it } from "vitest";
import { appHandoffUrl } from "../lib/app-handoff";

describe("appHandoffUrl", () => {
  it("carries the session in the fragment, not the query", () => {
    const url = new URL(appHandoffUrl({ access_token: "a.b", refresh_token: "r" }, "/home", "https://app.yrdly.ng"));
    expect(url.pathname).toBe("/auth/handoff");
    expect(url.searchParams.get("next")).toBe("/home");
    expect(url.search).not.toContain("a.b");
    expect(new URLSearchParams(url.hash.slice(1)).get("refresh_token")).toBe("r");
  });
  it("falls back to the plain page without a session", () => {
    expect(appHandoffUrl(null, "/home", "https://app.yrdly.ng/")).toBe("https://app.yrdly.ng/home");
  });
  it("never forwards to another site", () => {
    expect(appHandoffUrl(null, "//evil.com", "https://app.yrdly.ng")).toBe("https://app.yrdly.ng/home");
  });
});
