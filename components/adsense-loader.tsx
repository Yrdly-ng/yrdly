"use client";

import Script from "next/script";
import { usePathname } from "next/navigation";

const CLIENT = "ca-pub-4168167607384837";

// Ads and the AdSense loader are limited to pages with substantial publisher content.
// Utility screens (sign-in, sign-up, email preferences, scanner, auth callbacks and
// campaign landing pages) carry little or no editorial content and must not load it.
const EXCLUDED_PREFIXES = [
  "/login",
  "/signup",
  "/coming-soon",
  "/unsubscribe",
  "/auth",
  "/scanner",
  "/campaigns",
];

export function AdSenseLoader() {
  const pathname = usePathname() || "/";
  if (EXCLUDED_PREFIXES.some((prefix) => pathname === prefix || pathname.startsWith(`${prefix}/`))) {
    return null;
  }
  return (
    <Script
      id="adsense-loader"
      async
      strategy="afterInteractive"
      src={`https://pagead2.googlesyndication.com/pagead/js/adsbygoogle.js?client=${CLIENT}`}
      crossOrigin="anonymous"
    />
  );
}
