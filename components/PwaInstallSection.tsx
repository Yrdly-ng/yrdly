"use client";

import { ArrowUpRight, Download } from "lucide-react";
import { useState } from "react";
import { appLink } from "@/lib/app-links";

const GOOGLE_PLAY_URL = "https://play.google.com/store/apps/details?id=com.yrdly&utm_source=whatsapp&utm_campaign=android_launch_ng";

const instructions = {
  Android: [
    "Open app.yrdly.ng in Chrome and sign in.",
    "Open the browser menu, then choose Install app or Add to Home screen.",
    "Follow the prompt. YRDLY is now a tap away.",
  ],
  "iPhone / iPad": [
    "Open app.yrdly.ng in Safari and sign in.",
    "Tap Share, then choose Add to Home Screen.",
    "Tap Add. Open YRDLY from your home screen.",
  ],
  Desktop: [
    "Open app.yrdly.ng in Chrome or Edge.",
    "Choose the install option in the address bar or browser menu, when available.",
    "Confirm to open YRDLY in its own window.",
  ],
};

export function PwaInstallSection() {
  const [tab, setTab] = useState<keyof typeof instructions>("Android");

  return (
    <section className="section wrap install-section">
      <div>
        <p className="eyebrow">YOUR EVERYDAY, WITHIN REACH</p>
        <h2>
          Your neighbourhood.
          <br />
          <em>In your pocket.</em>
        </h2>
        <p>
          Take YRDLY with you. Get the Android app from Google Play, or open
          YRDLY in your browser and add it to your home screen.
        </p>
        <div className="hero-actions">
          <a
            href={GOOGLE_PLAY_URL}
            className="button button-primary"
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Get YRDLY on Google Play"
          >
            <Download size={15} aria-hidden="true" />
            Get it on Google Play
            <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a href={appLink()} className="text-link">
            Open the web app <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        </div>
      </div>
      <div>
        <div
          className="install-tabs"
          role="group"
          aria-label="Web app installation instructions"
        >
          {(Object.keys(instructions) as Array<keyof typeof instructions>).map(
            (key) => (
              <button
                key={key}
                aria-pressed={tab === key}
                onClick={() => setTab(key)}
              >
                {key}
              </button>
            ),
          )}
        </div>
        <ol className="install-steps" aria-label={"Web app installation instructions for " + tab}>
          {instructions[tab].map((step) => (
            <li key={step}>{step}</li>
          ))}
        </ol>
      </div>
    </section>
  );
}
