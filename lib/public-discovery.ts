import { createClient } from "@supabase/supabase-js";
import { unstable_cache } from "next/cache";
import type { PublicListing, PublicBusiness } from "./public-types";
import { APP_URL } from "./app-links";

export function getPublicDiscoveryClient() {
  const supabaseUrl =
    process.env.NEXT_PUBLIC_APP_SUPABASE_URL ||
    process.env.NEXT_PUBLIC_SUPABASE_URL ||
    "https://yoiyqxtpmxnrrbqqidcs.supabase.co";
  const supabaseAnonKey =
    process.env.NEXT_PUBLIC_APP_SUPABASE_ANON_KEY ||
    process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY ||
    "eyJhbGciOiJIUzI1NiIsInR5cCI6IkpXVCJ9.eyJpc3MiOiJzdXBhYmFzZSIsInJlZiI6InlvaXlxeHRwbXhucnJicXFpZGNzIiwicm9sZSI6ImFub24iLCJpYXQiOjE3NjAxMDY5OTksImV4cCI6MjA3NTY4Mjk5OX0.xL4t7V9BiaOxtdGrYqJMBXKLtP6JTwdU2akNwPP8t-w";
  if (!supabaseUrl || !supabaseAnonKey) return null;
  return createClient(supabaseUrl, supabaseAnonKey, {
    auth: { persistSession: false },
  });
}

// Anonymous reads only: the existing database policies remain the access boundary.
async function getPublicDiscoveryUncached() {
  const client = getPublicDiscoveryClient();
  if (!client)
    return {
      listings: [] as PublicListing[],
      businesses: [] as PublicBusiness[],
      unavailable: { marketplace: true, businesses: true },
    };
  const [listings, businesses] = await Promise.all([
    client
      .from("posts")
      .select(
        "id,title,text,image_urls,price,category,sub_category,state,lga,ward",
      )
      .in("category", ["For Sale", "Giveaway"])
      .eq("is_sold", false)
      .order("created_at", { ascending: false })
      .limit(36)
      .abortSignal(AbortSignal.timeout(8000)),
    client
      .from("businesses")
      .select(
        "id,name,description,category,logo,cover_image,image_urls,state,lga,ward",
      )
      .eq("is_active", true)
      .order("created_at", { ascending: false })
      .limit(24)
      .abortSignal(AbortSignal.timeout(8000)),
  ]);
  return {
    listings: (listings.data || []) as PublicListing[],
    businesses: (businesses.data || []) as PublicBusiness[],
    unavailable: { marketplace: Boolean(listings.error), businesses: Boolean(businesses.error) },
  };
}


// Public homepage discovery is non-personalized and can tolerate a short cache.
// This prevents every anonymous homepage request from issuing duplicate DB reads.
export const getPublicDiscovery = unstable_cache(
  getPublicDiscoveryUncached,
  ["yrdly-public-discovery-v1"],
  { revalidate: 60, tags: ["public-discovery"] },
);


// Approved campaign participants are fetched from the app's public campaign
// endpoint, then enriched with the public business profile (cover, category,
// description). This keeps the showcase aligned with approved participants
// without exposing campaign-participation tables to anonymous database reads.
export const getCampaignShowcaseBusinesses = unstable_cache(
  async (): Promise<PublicBusiness[]> => {
    try {
      const response = await fetch(
        `${APP_URL.replace(/\/$/, "")}/api/campaigns/small-businesses`,
        { cache: "no-store", signal: AbortSignal.timeout(10000) },
      );
      if (!response.ok) return [];
      const payload = await response.json();
      const entries = Array.isArray(payload?.snapshot?.entries)
        ? payload.snapshot.entries
        : [];
      const ids = entries
        .map((entry: { businessId?: unknown }) =>
          typeof entry.businessId === "string" ? entry.businessId : "",
        )
        .filter(Boolean);
      if (!ids.length) return [];
      const client = getPublicDiscoveryClient();
      if (!client) {
        return entries
          .filter((entry: { businessId?: unknown; name?: unknown }) =>
            typeof entry.businessId === "string" && typeof entry.name === "string",
          )
          .map((entry: { businessId: string; name: string; logoUrl?: string | null }) => ({
            id: entry.businessId,
            name: entry.name,
            logo: entry.logoUrl || null,
          }));
      }
      const { data, error } = await client
        .from("businesses")
        .select("id,name,description,category,logo,cover_image,image_urls,state,lga,ward,is_active")
        .in("id", ids)
        .eq("is_active", true);
      if (error || !data) return [];
      const byId = new Map(data.map((business) => [business.id, business]));
      return entries.flatMap((entry: { businessId?: string; name?: string; logoUrl?: string | null }) => {
        const business = entry.businessId ? byId.get(entry.businessId) : undefined;
        if (!business || typeof entry.name !== "string") return [];
        return [{
          id: business.id,
          name: business.name || entry.name,
          description: business.description || "",
          category: business.category || "Participating business",
          logo: business.logo || entry.logoUrl || null,
          cover_image: business.cover_image || null,
          image_urls: business.image_urls || [],
          state: business.state || null,
          lga: business.lga || null,
          ward: business.ward || null,
        }];
      });
    } catch {
      return [];
    }
  },
  ["yrdly-approved-campaign-business-showcase-v1"],
  { revalidate: 60, tags: ["public-discovery", "campaign-showcase"] },
);
