import Link from "next/link";
import Header from "@/components/header";
import Footer from "@/components/footer";

export const metadata = {
  title: "Privacy Policy - Yrdly",
  description: "Comprehensive Privacy Policy detailing how Yrdly collects, uses, stores, and protects your personal information.",
  alternates: {
    canonical: "/privacy-policy",
  },
};

const SECTIONS = [
  {
    id: "overview",
    title: "1. Overview & Scope",
    intro: "Yrdly Technologies Limited (\"Yrdly\", \"we\", \"us\", or \"our\") operates the Yrdly mobile application, web applications (including yrdly.ng and app.yrdly.ng), and related services (collectively, the \"Services\"). This Privacy Policy explains how we collect, process, share, and protect your personal information when you register an account, browse local listings, buy or sell items, organize or join neighborhood events, or use our integrated payment and escrow features.",
    items: [
      [null, "By creating an account or using our Services, you acknowledge that you have read and understood this Privacy Policy."],
      [null, "This policy applies to all users, including buyers, sellers, event organizers, and general visitors across all platforms."]
    ],
  },
  {
    id: "data-collection",
    title: "2. Information We Collect",
    intro: "We collect information to provide, secure, and improve our neighborhood marketplace services. The categories of data we collect include:",
    items: [
      ["Account & Profile Information:", " Full name, email address, phone number, profile picture, username, and password hashes created during registration."],
      ["Identity Verification Data:", " Government-issued identification documents, Bank Verification Number (BVN), National Identification Number (NIN), or selfie verification photos when required for seller verification, high-value transactions, or anti-fraud compliance."],
      ["Financial & Escrow Transaction Data:", " Bank account numbers, payout bank details, escrow transaction history, payment status, transaction reference IDs, and billing addresses. Payment card details are processed directly by our PCI-DSS compliant payment partners (such as Payluk) and are never stored on Yrdly servers."],
      ["User Content & Listings:", " Images, item descriptions, prices, categories, event details, comments, ratings, and in-app chat communications exchanged between buyers and sellers."],
      ["Location & Geographical Data:", " Precise GPS location (with your explicit permission) or approximate location based on IP address and postal/neighborhood selections. Location data is used to match you with nearby listings, calculate item distances, and verify local community boundaries."],
      ["Device & Technical Identifiers:", " IP address, account and session identifiers, device hardware model, operating system version, browser type, app version, and push notification tokens. Mobile product analytics and error reporting use your account UUID and, when available, your email address to help identify your account when reviewing usage or diagnosing a problem. These mobile integrations do not use IDFA or Android Advertising ID for advertising tracking."],
      ["Usage & Log Data:", " Screen visits, selected feature interactions, timestamps, crash logs, and diagnostic information. Mobile screen analytics use route templates rather than conversation IDs or URL query parameters."],
      ["Diagnostic Session Replay:", " Sentry may record sampled mobile sessions and sessions associated with errors to help us reproduce problems. The recorder is configured to mask text, inputs, images, maps, video, camera previews and embedded web content. It records interaction and screen structure; network request bodies are not recorded."],
      ["Support Conversations:", " Messages and attachments you send to support, together with your name or username, email, account ID, phone-verification status and profile area (state, local government area, city or ward), help our support team identify your account and resolve requests."]
    ],
  },
  {
    id: "collection-methods",
    title: "3. How We Collect Your Information",
    intro: "We gather information through three main channels:",
    items: [
      ["Directly from You:", " When you sign up, complete your profile, post a listing, message a user, fund an escrow account, or contact customer support."],
      ["Automated Technologies:", " As you navigate our app or website, background processes collect technical, log, and location data via cookies, local storage, and mobile SDKs."],
      ["Third-Party Partners:", " From payment processors (e.g., Payluk), identity verification services, and authentication providers (e.g., Google or Apple sign-in)."]
    ],
  },
  {
    id: "how-we-use",
    title: "4. How We Use Your Information",
    intro: "We process your personal information for specific, lawful operational purposes, including:",
    items: [
      ["Core Marketplace Features:", " Facilitating local buying, selling, item discovery, neighborhood event coordination, and buyer-seller messaging."],
      ["Escrow & Payment Processing:", " Processing payments, holding funds in secure escrow until order delivery confirmation, executing payouts, and managing refunds or dispute resolutions."],
      ["Location-Based Services:", " Displaying distance-sorted listings, displaying local neighborhood hubs, and enabling location-filtered searches."],
      ["Account Security & Fraud Prevention:", " Authenticating user logins, monitoring suspicious activity, preventing scam listings, and verifying seller identities."],
      ["Communications & Alerts:", " Sending order updates, escrow status changes, chat notification alerts, security warnings, and customer support responses."],
      ["Analytics & System Improvement:", " Analyzing usage patterns, optimizing mobile app responsiveness, debugging software errors, and developing new features."],
      ["Legal & Regulatory Compliance:", " Complying with financial regulations, anti-money laundering (AML) laws, tax requirements, and valid law enforcement inquiries."]
    ],
  },
  {
    id: "device-permissions",
    title: "5. Mobile Device Permissions",
    intro: "Our mobile application requires access to certain device features to function properly. You can manage these permissions at any time in your device settings:",
    items: [
      ["Location Access:", " Used to calculate proximity to sellers, display nearby listings, and set your local neighborhood."],
      ["Camera & Photo Library:", " Used to capture and upload images of items for sale, event banners, and profile pictures."],
      ["Push Notifications:", " Used to send instant alerts for incoming buyer messages, offer updates, escrow releases, and account notifications."],
      ["Storage Access:", " Used to temporarily cache app images, speed up load times, and export transaction receipts."]
    ],
  },
  {
    id: "data-sharing",
    title: "6. Sharing & Disclosure of Information",
    intro: "We do not sell, rent, or trade your personal data to third parties or data brokers for marketing purposes. We share information only under the following strictly defined conditions:",
    items: [
      ["Public Marketplace Interactions:", " Your public profile name, avatar, member rating, general neighborhood location, and active listings are visible to other Yrdly users."],
      ["Payment & Escrow Service Providers:", " We share necessary transaction metadata with licensed payment processors (including Payluk at api.payluk.ng) to process payments, manage escrow accounts, and disburse bank payouts."],
      ["Infrastructure & Cloud Vendors:", " Service providers host our databases (Supabase), run web servers (Vercel), and deliver transactional emails (Resend)."],
      ["Mobile Analytics & Diagnostics:", " PostHog receives account UUIDs, account email addresses when available, screen templates and selected feature events to help improve the product and find an account when investigating usage. Sentry receives account UUIDs and email addresses when available, sanitized error diagnostics, app/device information and masked session replays to investigate failures. Names, message text and uploaded media are not deliberately included in these mobile analytics/error payloads. Providers may receive your IP address when your device connects to their services."],
      ["Customer Support:", " Crisp receives support messages and attachments, along with the account and profile details described above, to provide and maintain our support conversation history."],
      ["Advertising (Google AdSense):", " The public pages of yrdly.ng may display ads served by Google. Google and its partners use cookies to serve ads based on a visitor's previous visits to this and other websites. You can opt out of personalised advertising at adssettings.google.com, and learn how Google uses data from sites that use its services at policies.google.com/technologies/partner-sites. Advertising is limited to public website pages; it is not shown on sign-in or sign-up screens or inside the signed-in app."],
      ["Legal Authorities & Protection:", " When required by applicable law, court order, subpoena, or government regulation, or when necessary to investigate potential fraud, enforce our Terms of Service, or protect the safety of our users."]
    ],
  },
  {
    id: "data-retention",
    title: "7. Data Security & Storage",
    intro: "We maintain rigorous technical and organizational safeguards to protect your personal data against unauthorized access, loss, alteration, or disclosure:",
    items: [
      ["Encryption Standards:", " All data transmitted between your device and our servers is encrypted using industry-standard Transport Layer Security (TLS/SSL). Sensitive database records are encrypted at rest using AES-256 encryption."],
      ["Access Control:", " Access to personal data is restricted strictly to authorized personnel and sub-processors bound by confidentiality obligations."],
      ["Retention Period:", " We retain personal data for as long as your account remains active or as needed to provide Services. Financial and escrow transaction records are retained for up to 7 years to satisfy statutory tax, accounting, and anti-money laundering requirements."]
    ],
  },
  {
    id: "user-rights",
    title: "8. Your Data Rights & Account Deletion",
    intro: "Depending on your jurisdiction, you possess the following rights regarding your personal information:",
    items: [
      ["Access & Update:", " You can review and modify your account details, profile picture, and phone number directly within the app settings."],
      ["Opt-Out of Marketing:", " You can opt out of promotional communications at any time using the unsubscribe link in emails or disabling marketing notifications."],
      ["Location & Permission Revocation:", " You can disable location access or push notifications via your mobile device's operating system settings."],
      ["Account & Data Erasure Request:", " You have the right to request permanent deletion of your account and associated personal data. To delete your account and erase your data: (1) Open the Yrdly mobile app and navigate to Settings > Request Account Deletion, or use the account-deletion option in the web app settings, or (2) Send an explicit written deletion request to support@yrdly.ng from your registered email address. We will verify your identity and process the erasure within 30 days, subject to legally mandatory transaction retention rules."]
    ],
  },
  {
    id: "children-privacy",
    title: "9. Children's Privacy",
    intro: "You must be at least 18 to hold a Yrdly account or use our community, messaging, marketplace and event services. We do not knowingly permit accounts belonging to children under 18. If you believe a child has an account or has submitted personal data, contact support@yrdly.ng. We review these reports, restrict underage accounts and remove associated personal data, except information that must be retained for safety investigations or legal obligations. Anyone may contact us to report a safety concern without creating an account.",
    items: [],
  },
  {
    id: "international-transfers",
    title: "10. International Data Transfers & Compliance",
    intro: "Your information may be stored and processed in secure data centers operating in Nigeria or international cloud regions (such as AWS/Supabase infrastructure). We ensure all cross-border data transfers comply with applicable data protection regulations, including the Nigeria Data Protection Act (NDPA) and international standards.",
    items: [],
  },
  {
    id: "advertising-cookies",
    title: "11. Advertising, Measurement & Cookies",
    intro: "Our public marketing website (yrdly.ng) utilizes first-party cookies and third-party advertising services (such as Google Ads and Google AdSense) to deliver relevant promotions, measure ad performance, and analyze site traffic.",
    items: [
      ["Advertising & Conversion Tracking:", " Google uses advertising cookies and measurement scripts to serve ads based on prior visits to our website or other sites on the Internet. These tools enable Google and its partners to measure ad performance and display relevant advertisements."],
      ["Managing & Opting Out:", " You can opt out of personalized advertising by visiting Google Ads Settings at https://adssettings.google.com. Alternatively, you can opt out of third-party cookies for personalized advertising by visiting https://aboutads.info."],
      ["Google Advertising Policy:", " For complete details on how Google processes data collected through partner sites, visit https://policies.google.com/technologies/ads."]
    ],
  },
  {
    id: "policy-updates",
    title: "12. Updates to This Policy",
    intro: "We may update this Privacy Policy periodically to reflect changes in our platform features, legal duties, or security practices. Material updates will be communicated via in-app notifications, email alerts, or by updating the \"Last updated\" timestamp on this page. Continued use of Yrdly after changes take effect constitutes your acceptance of the revised policy.",
    items: [],
  },
  {
    id: "contact-us",
    title: "13. Contact Us & Data Officer",
    intro: "If you have questions, concerns, or requests regarding this Privacy Policy or your data privacy rights, please contact our Data Protection Team at:",
    items: [
      ["Email Support:", " support@yrdly.ng"],
      ["Official Website:", " https://yrdly.ng"],
      ["Data Controller:", " Yrdly Technologies Limited (RC: 9267059), Oyo State, Nigeria"]
    ],
  },
];

export default function PrivacyPolicyPage() {
  return (
    <div style={{ minHeight: "100vh", background: "var(--bg)", color: "var(--fg)", display: "flex", flexDirection: "column" }}>
      <Header />
      <main id="main-content" className="legacy-content">

      {/* Header band */}
      <section style={{ paddingTop: 55, paddingBottom: "4rem", paddingLeft: "1.5rem", paddingRight: "1.5rem", background: "var(--section-alt)" }}>
        <div style={{ maxWidth: 800, margin: "0 auto" }}>
          <Link
            href="/"
            style={{
              fontSize: "0.82rem",
              color: "var(--fg-muted)",
              fontFamily: "var(--font-work-sans), sans-serif",
              marginBottom: "1.5rem",
              display: "flex",
              alignItems: "center",
              gap: 4,
              textDecoration: "none",
              width: "fit-content",
            }}
          >
            ← Back to Home
          </Link>
          <span className="pill" style={{ marginBottom: "1rem", display: "inline-flex" }}>Legal & Compliance</span>
          <h1
            className="font-display"
            style={{
              fontSize: "clamp(2.4rem, 5vw, 3.5rem)",
              fontWeight: 600,
              color: "var(--fg)",
              lineHeight: 1.15,
              marginBottom: "0.75rem",
            }}
          >
            Privacy Policy
          </h1>
          <p style={{ fontSize: "0.9rem", color: "var(--fg-muted)", fontWeight: 400 }}>Last updated: October 29, 2026</p>
        </div>
      </section>

      {/* Body */}
      <section style={{ padding: "4rem 1.5rem 6rem", flex: 1 }}>
        <div
          className="redesign-card"
          style={{ maxWidth: 800, margin: "0 auto", padding: "2.5rem 2rem", background: "var(--bg-card)" }}
        >
          <p style={{ fontSize: "0.95rem", lineHeight: 1.8, color: "var(--fg-muted)", fontWeight: 400, marginBottom: "2.5rem" }}>
            At Yrdly, your privacy and data security are fundamental to our operations. This Privacy Policy provides complete transparency regarding how we collect, process, store, share, and protect your personal information across all Yrdly applications and services.
          </p>
          <div style={{ display: "flex", flexDirection: "column", gap: "2.5rem" }}>
            {SECTIONS.map((s) => (
              <div key={s.id || s.title} id={s.id}>
                <h2 className="font-display" style={{ fontSize: "1.25rem", fontWeight: 600, color: "var(--fg)", marginBottom: "0.75rem" }}>
                  {s.title}
                </h2>
                {s.intro && (
                  <p style={{ fontSize: "0.92rem", lineHeight: 1.8, color: "var(--fg-muted)", fontWeight: 400, marginBottom: "0.5rem" }}>
                    {s.intro}
                  </p>
                )}
                {s.id === "children-privacy" && (
                  <p style={{ fontSize: "0.92rem", lineHeight: 1.8, marginTop: "0.75rem" }}>
                    Read our <Link href="/child-safety" style={{ color: "var(--green-text)", textDecoration: "underline" }}>Child Safety Standards</Link> for prohibited conduct and reporting guidance.
                  </p>
                )}
                {s.items.length > 0 && (
                  <ul style={{ listStyle: "disc", paddingLeft: "1.25rem", display: "flex", flexDirection: "column", gap: "0.6rem", marginTop: "0.5rem" }}>
                    {s.items.map(([bold, rest], i) => (
                      <li key={i} style={{ fontSize: "0.9rem", lineHeight: 1.8, color: "var(--fg-muted)", fontWeight: 400 }}>
                        {bold && <strong style={{ color: "var(--fg)", fontWeight: 500 }}>{bold} </strong>}
                        {rest}
                      </li>
                    ))}
                  </ul>
                )}
              </div>
            ))}
          </div>
        </div>
      </section>

      </main>
      <Footer />
    </div>
  );
}
