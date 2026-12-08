import { NextResponse } from "next/server";
import { revalidatePath } from "next/cache";
import { createClient } from "@supabase/supabase-js";

// Lets a signed-in blog editor refresh the public blog pages immediately after publishing.
// The editor's own access token is used, so the database allow-list is the only authority.
export async function POST(request: Request) {
  const token = request.headers.get("authorization")?.replace(/^Bearer\s+/i, "");
  const url = process.env.NEXT_PUBLIC_APP_SUPABASE_URL || process.env.NEXT_PUBLIC_SUPABASE_URL;
  const anon = process.env.NEXT_PUBLIC_APP_SUPABASE_ANON_KEY || process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;
  if (!token || !url || !anon) return NextResponse.json({ ok: false }, { status: 401 });

  const client = createClient(url, anon, {
    auth: { persistSession: false },
    global: { headers: { Authorization: `Bearer ${token}` } },
  });
  const { data, error } = await client.from("blog_editors").select("user_id").limit(1);
  if (error || !data || data.length === 0) return NextResponse.json({ ok: false }, { status: 403 });

  let slug: unknown;
  try {
    slug = (await request.json())?.slug;
  } catch {
    slug = undefined;
  }
  revalidatePath("/blog");
  revalidatePath("/sitemap.xml");
  if (typeof slug === "string" && /^[a-z0-9]+(-[a-z0-9]+)*$/.test(slug)) revalidatePath(`/blog/${slug}`);
  return NextResponse.json({ ok: true });
}
