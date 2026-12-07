"use client";

import { useCallback, useEffect, useState } from "react";
import type { Session } from "@supabase/supabase-js";
import { supabaseAuthClient as supabase } from "@/lib/supabase-auth-client";

type Section = { heading: string; body: string; keyTakeaway: string };
type Post = {
  id?: string;
  slug: string;
  title: string;
  excerpt: string;
  category: string;
  read_time: string;
  cover_image: string;
  author_name: string;
  author_role: string;
  intro: string;
  sections: Section[];
  conclusion: string;
  status: "draft" | "published";
  published_at?: string | null;
  updated_at?: string;
};

const COVERS = ["market.jpg", "market-2.jpg", "trust.jpg", "community-banner.jpg", "hero-community.jpg"];
const CATEGORIES = ["Selling Guides", "Buying Guides", "Safety", "Local Services", "For Businesses", "Community", "Events", "News"];

const blank = (): Post => ({
  slug: "",
  title: "",
  excerpt: "",
  category: CATEGORIES[0],
  read_time: "5 min read",
  cover_image: "/images/market.jpg",
  author_name: "The YRDLY Team",
  author_role: "Editorial",
  intro: "",
  sections: [{ heading: "", body: "", keyTakeaway: "" }],
  conclusion: "",
  status: "draft",
});

const slugify = (t: string) =>
  t.toLowerCase().replace(/[’']/g, "").replace(/[^a-z0-9]+/g, "-").replace(/^-+|-+$/g, "").slice(0, 100);

// Database sections are {heading, body: string[], keyTakeaway?}; the form edits body as blank-line separated text.
const fromDb = (rows: unknown): Section[] =>
  Array.isArray(rows)
    ? rows.map((r: { heading?: string; body?: string[]; keyTakeaway?: string }) => ({
        heading: r.heading ?? "",
        body: (r.body ?? []).join("\n\n"),
        keyTakeaway: r.keyTakeaway ?? "",
      }))
    : [];
const toDb = (sections: Section[]) =>
  sections
    .filter((s) => s.heading.trim() && s.body.trim())
    .map((s) => ({
      heading: s.heading.trim(),
      body: s.body.split(/\n\s*\n/).map((p) => p.trim()).filter(Boolean),
      ...(s.keyTakeaway.trim() ? { keyTakeaway: s.keyTakeaway.trim() } : {}),
    }));

const box: React.CSSProperties = { width: "100%", padding: "10px 12px", border: "1px solid #cfcfcf", borderRadius: 8, font: "inherit", background: "#fff", color: "#111" };
const label: React.CSSProperties = { display: "block", fontWeight: 600, fontSize: 14, margin: "16px 0 6px" };
const btn: React.CSSProperties = { padding: "10px 16px", borderRadius: 8, border: "1px solid #111", background: "#111", color: "#fff", font: "inherit", cursor: "pointer" };
const btnLight: React.CSSProperties = { ...btn, background: "#fff", color: "#111" };

export default function StudioPage() {
  const [session, setSession] = useState<Session | null>(null);
  const [ready, setReady] = useState(false);
  const [isEditor, setIsEditor] = useState(false);
  const [posts, setPosts] = useState<Post[]>([]);
  const [editing, setEditing] = useState<Post | null>(null);
  const [slugTouched, setSlugTouched] = useState(false);
  const [msg, setMsg] = useState<{ ok: boolean; text: string } | null>(null);
  const [busy, setBusy] = useState(false);
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const loadPosts = useCallback(async () => {
    if (!supabase) return;
    const { data, error } = await supabase
      .from("blog_posts")
      .select("*")
      .order("updated_at", { ascending: false });
    if (error) setMsg({ ok: false, text: error.message });
    else setPosts((data ?? []).map((p) => ({ ...p, sections: fromDb(p.sections) })) as Post[]);
  }, []);

  useEffect(() => {
    if (!supabase) { setReady(true); return; }
    supabase.auth.getSession().then(({ data }) => { setSession(data.session); setReady(true); });
    const { data: sub } = supabase.auth.onAuthStateChange((_e, s) => setSession(s));
    return () => sub.subscription.unsubscribe();
  }, []);

  useEffect(() => {
    if (!supabase || !session) { setIsEditor(false); return; }
    supabase.from("blog_editors").select("user_id").limit(1).then(({ data }) => {
      const ok = !!data && data.length > 0;
      setIsEditor(ok);
      if (ok) loadPosts();
    });
  }, [session, loadPosts]);

  async function signIn(e: React.FormEvent) {
    e.preventDefault();
    if (!supabase) return;
    setBusy(true); setMsg(null);
    const { error } = await supabase.auth.signInWithPassword({ email, password });
    setBusy(false);
    if (error) setMsg({ ok: false, text: "Sign-in failed. Check your email and password." });
  }

  async function refreshSite(slug: string) {
    const token = (await supabase?.auth.getSession())?.data.session?.access_token;
    if (!token) return;
    await fetch("/api/studio/revalidate", {
      method: "POST",
      headers: { Authorization: `Bearer ${token}`, "Content-Type": "application/json" },
      body: JSON.stringify({ slug }),
    }).catch(() => undefined);
  }

  async function save(status: "draft" | "published") {
    if (!supabase || !editing) return;
    const p = editing;
    const sections = toDb(p.sections);
    if (status === "published" && sections.length < 2) {
      setMsg({ ok: false, text: "Add at least two sections (heading and text) before publishing." });
      return;
    }
    setBusy(true); setMsg(null);
    const row = {
      slug: p.slug.trim(), title: p.title.trim(), excerpt: p.excerpt.trim(), category: p.category.trim(),
      read_time: p.read_time.trim(), cover_image: p.cover_image, author_name: p.author_name.trim(),
      author_role: p.author_role.trim(), intro: p.intro.trim(), sections, conclusion: p.conclusion.trim(),
      status, published_at: status === "published" ? p.published_at ?? new Date().toISOString() : p.published_at ?? null,
    };
    const { data, error } = p.id
      ? await supabase.from("blog_posts").update(row).eq("id", p.id).select().single()
      : await supabase.from("blog_posts").insert(row).select().single();
    setBusy(false);
    if (error) {
      setMsg({ ok: false, text: error.code === "23505" ? "That web address (slug) is already used by another post." : error.message });
      return;
    }
    setEditing({ ...(data as Post), sections: fromDb((data as Post).sections) });
    setMsg({ ok: true, text: status === "published" ? "Published. The public blog updates within a minute." : "Draft saved." });
    await loadPosts();
    await refreshSite(row.slug);
  }

  async function remove() {
    if (!supabase || !editing?.id) return;
    if (!window.confirm("Delete this post permanently?")) return;
    setBusy(true);
    const { error } = await supabase.from("blog_posts").delete().eq("id", editing.id);
    setBusy(false);
    if (error) { setMsg({ ok: false, text: error.message }); return; }
    await refreshSite(editing.slug);
    setEditing(null); setMsg({ ok: true, text: "Post deleted." }); loadPosts();
  }

  const set = <K extends keyof Post>(k: K, v: Post[K]) => setEditing((e) => (e ? { ...e, [k]: v } : e));
  const setSection = (i: number, patch: Partial<Section>) =>
    setEditing((e) => (e ? { ...e, sections: e.sections.map((s, j) => (j === i ? { ...s, ...patch } : s)) } : e));

  const wrap: React.CSSProperties = { maxWidth: 820, margin: "0 auto", padding: "32px 20px 80px", fontFamily: "system-ui, sans-serif", color: "#111" };

  if (!ready) return <main style={wrap}>Loading…</main>;
  if (!supabase) return <main style={wrap}>The studio is not configured.</main>;

  if (!session) {
    return (
      <main style={wrap}>
        <h1>Journal studio</h1>
        <p>Sign in with your YRDLY account to write and publish journal posts.</p>
        <form onSubmit={signIn} style={{ maxWidth: 360 }}>
          <label style={label} htmlFor="e">Email</label>
          <input id="e" style={box} type="email" autoComplete="email" required value={email} onChange={(e) => setEmail(e.target.value)} />
          <label style={label} htmlFor="p">Password</label>
          <input id="p" style={box} type="password" autoComplete="current-password" required value={password} onChange={(e) => setPassword(e.target.value)} />
          <p style={{ marginTop: 16 }}><button style={btn} disabled={busy}>{busy ? "Signing in…" : "Sign in"}</button></p>
          {msg && <p role="alert" style={{ color: "#b00020" }}>{msg.text}</p>}
        </form>
      </main>
    );
  }

  if (!isEditor) {
    return (
      <main style={wrap}>
        <h1>Journal studio</h1>
        <p>This account is not set up as a journal editor. Ask a YRDLY administrator to add you, then refresh this page.</p>
        <button style={btnLight} onClick={() => supabase?.auth.signOut()}>Sign out</button>
      </main>
    );
  }

  return (
    <main style={wrap}>
      <div style={{ display: "flex", justifyContent: "space-between", alignItems: "center", flexWrap: "wrap", gap: 12 }}>
        <h1 style={{ margin: 0 }}>Journal studio</h1>
        <span>
          <button style={btn} onClick={() => { setEditing(blank()); setSlugTouched(false); setMsg(null); }}>New post</button>{" "}
          <button style={btnLight} onClick={() => supabase?.auth.signOut()}>Sign out</button>
        </span>
      </div>
      {msg && <p role="status" style={{ color: msg.ok ? "#0a6b2d" : "#b00020", marginTop: 16 }}>{msg.text}</p>}

      {!editing && (
        <section style={{ marginTop: 24 }}>
          <h2>Your posts</h2>
          {posts.length === 0 && <p>No posts yet. Click “New post” to write the first one.</p>}
          <ul style={{ listStyle: "none", padding: 0 }}>
            {posts.map((p) => (
              <li key={p.id} style={{ border: "1px solid #ddd", borderRadius: 10, padding: 14, marginBottom: 10, display: "flex", justifyContent: "space-between", gap: 12, alignItems: "center" }}>
                <span>
                  <strong>{p.title}</strong><br />
                  <small>{p.status === "published" ? "Published" : "Draft"} · /blog/{p.slug}</small>
                </span>
                <button style={btnLight} onClick={() => { setEditing(p); setSlugTouched(true); setMsg(null); }}>Edit</button>
              </li>
            ))}
          </ul>
        </section>
      )}

      {editing && (
        <section>
          <p><button style={btnLight} onClick={() => { setEditing(null); setMsg(null); }}>← All posts</button></p>
          <label style={label} htmlFor="t">Title</label>
          <input id="t" style={box} value={editing.title} maxLength={200}
            onChange={(e) => { set("title", e.target.value); if (!slugTouched && !editing.id) set("slug", slugify(e.target.value)); }} />
          <label style={label} htmlFor="s">Web address (slug)</label>
          <input id="s" style={box} value={editing.slug} maxLength={120} disabled={editing.status === "published"}
            onChange={(e) => { setSlugTouched(true); set("slug", slugify(e.target.value)); }} />
          <small>yrdly.ng/blog/{editing.slug || "…"} {editing.status === "published" && "(locked once published, so links keep working)"}</small>
          <label style={label} htmlFor="x">Short summary (shown on the blog list and in search results)</label>
          <textarea id="x" style={box} rows={3} maxLength={400} value={editing.excerpt} onChange={(e) => set("excerpt", e.target.value)} />
          <div style={{ display: "grid", gridTemplateColumns: "repeat(auto-fit, minmax(220px, 1fr))", gap: 12 }}>
            <div>
              <label style={label} htmlFor="c">Category</label>
              <input id="c" style={box} list="cats" value={editing.category} onChange={(e) => set("category", e.target.value)} />
              <datalist id="cats">{CATEGORIES.map((c) => <option key={c} value={c} />)}</datalist>
            </div>
            <div>
              <label style={label} htmlFor="r">Reading time</label>
              <input id="r" style={box} value={editing.read_time} onChange={(e) => set("read_time", e.target.value)} />
            </div>
            <div>
              <label style={label} htmlFor="i">Cover image</label>
              <select id="i" style={box} value={editing.cover_image} onChange={(e) => set("cover_image", e.target.value)}>
                {COVERS.map((c) => <option key={c} value={`/images/${c}`}>{c}</option>)}
              </select>
            </div>
            <div>
              <label style={label} htmlFor="an">Author</label>
              <input id="an" style={box} value={editing.author_name} onChange={(e) => set("author_name", e.target.value)} />
            </div>
            <div>
              <label style={label} htmlFor="ar">Author role</label>
              <input id="ar" style={box} value={editing.author_role} onChange={(e) => set("author_role", e.target.value)} />
            </div>
          </div>
          <label style={label} htmlFor="in">Introduction</label>
          <textarea id="in" style={box} rows={5} value={editing.intro} onChange={(e) => set("intro", e.target.value)} />

          <h2 style={{ marginTop: 28 }}>Sections</h2>
          <p style={{ marginTop: 0 }}><small>Separate paragraphs with a blank line. Write original, useful content; do not copy from other websites.</small></p>
          {editing.sections.map((s, i) => (
            <div key={i} style={{ border: "1px solid #ddd", borderRadius: 10, padding: 14, marginBottom: 14 }}>
              <label style={{ ...label, marginTop: 0 }}>Heading {i + 1}</label>
              <input style={box} value={s.heading} onChange={(e) => setSection(i, { heading: e.target.value })} />
              <label style={label}>Text</label>
              <textarea style={box} rows={7} value={s.body} onChange={(e) => setSection(i, { body: e.target.value })} />
              <label style={label}>Key takeaway (optional)</label>
              <input style={box} value={s.keyTakeaway} onChange={(e) => setSection(i, { keyTakeaway: e.target.value })} />
              <p style={{ marginBottom: 0 }}>
                <button type="button" style={btnLight} disabled={i === 0} onClick={() => set("sections", swap(editing.sections, i, i - 1))}>Move up</button>{" "}
                <button type="button" style={btnLight} disabled={i === editing.sections.length - 1} onClick={() => set("sections", swap(editing.sections, i, i + 1))}>Move down</button>{" "}
                <button type="button" style={btnLight} onClick={() => set("sections", editing.sections.filter((_, j) => j !== i))}>Remove</button>
              </p>
            </div>
          ))}
          <button type="button" style={btnLight} disabled={editing.sections.length >= 20}
            onClick={() => set("sections", [...editing.sections, { heading: "", body: "", keyTakeaway: "" }])}>Add section</button>

          <label style={label} htmlFor="co">Conclusion</label>
          <textarea id="co" style={box} rows={4} value={editing.conclusion} onChange={(e) => set("conclusion", e.target.value)} />

          <p style={{ marginTop: 28, display: "flex", gap: 10, flexWrap: "wrap" }}>
            <button style={btnLight} disabled={busy} onClick={() => save("draft")}>Save as draft</button>
            <button style={btn} disabled={busy} onClick={() => save("published")}>{editing.status === "published" ? "Update published post" : "Publish"}</button>
            {editing.id && editing.status === "published" && <button style={btnLight} disabled={busy} onClick={() => save("draft")}>Unpublish</button>}
            {editing.id && <button style={{ ...btnLight, color: "#b00020", borderColor: "#b00020" }} disabled={busy} onClick={remove}>Delete</button>}
          </p>
          {editing.status === "published" && editing.slug && <p><a href={`/blog/${editing.slug}`} target="_blank" rel="noreferrer">View on the site ↗</a></p>}
        </section>
      )}
    </main>
  );
}

function swap<T>(arr: T[], a: number, b: number): T[] {
  const next = arr.slice();
  [next[a], next[b]] = [next[b], next[a]];
  return next;
}
