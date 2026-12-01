"use client";

import Image from "next/image";
import { useEffect, useState } from "react";
import { ArrowLeft, ArrowRight, ArrowUpRight, Pause, Play } from "lucide-react";
import { appLink } from "@/lib/app-links";
import { firstImage, locationLabel, type PublicBusiness } from "@/lib/public-types";

export function ParticipatingBusinessesSlideshow({
  businesses,
}: {
  businesses: PublicBusiness[];
}) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [userPaused, setUserPaused] = useState(false);\n  const [hovered, setHovered] = useState(false);\n  const [focused, setFocused] = useState(false);\n  const paused = userPaused || hovered || focused;

  useEffect(() => {
    if (paused || businesses.length < 2) return;
    const reduceMotion = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    if (reduceMotion) return;
    const timer = window.setInterval(() => {
      setActiveIndex((current) => (current + 1) % businesses.length);
    }, 6000);
    return () => window.clearInterval(timer);
  }, [businesses.length, paused]);

  if (!businesses.length) return null;

  const business = businesses[activeIndex];
  const image = business.cover_image || firstImage(business.image_urls) || business.logo;
  const description = business.description?.trim() || `Discover products and services from ${business.name} on YRDLY.`;
  const move = (direction: number) => {
    setActiveIndex((current) => (current + direction + businesses.length) % businesses.length);
  };

  return (
    <section
      className="participating-showcase wrap"
      aria-label="Participating local businesses"
      onMouseEnter={() => setPaused(true)}
      onMouseLeave={() => setPaused(false)}
      onFocus={() => setPaused(true)}
      onBlur={(event) => {
        if (!event.currentTarget.contains(event.relatedTarget as Node | null)) setPaused(false);
      }}
    >
      <div className="participating-showcase-inner">
        <div className="participating-showcase-heading">
          <div>
            <p className="eyebrow">MEET THE BUSINESSES</p>
            <h2>Good businesses. <em>Worth discovering.</em></h2>
          </div>
          <p>Shop from the local businesses that took part in our November community campaign.</p>
        </div>
        <a
          key={business.id}
          className="participating-showcase-slide"
          href={appLink(`/businesses/${business.id}`)}
          aria-label={`Visit ${business.name} on YRDLY`}
        >
          {image ? (
            <div className="participating-showcase-image">
              <Image src={image} alt="" fill priority={activeIndex === 0} unoptimized sizes="100vw" />
            </div>
          ) : null}
          <span className="participating-showcase-shade" aria-hidden="true" />
          <div className="participating-showcase-copy">
            <p className="eyebrow">{business.category || "PARTICIPATING BUSINESS"} · {locationLabel(business)}</p>
            <h3>{business.name}</h3>
            <p>{description}</p>
            <span className="participating-showcase-cta">
              Visit business <ArrowUpRight size={15} aria-hidden="true" />
            </span>
          </div>
        </a>
        <div className="participating-showcase-controls">
          <p>{String(activeIndex + 1).padStart(2, "0")} / {String(businesses.length).padStart(2, "0")} · {paused ? "Paused" : "Auto-playing"}</p>
          <div className="participating-showcase-actions">
            <div className="participating-showcase-dots" aria-label="Choose a business">
              {businesses.map((item, index) => (
                <button
                  key={item.id}
                  type="button"
                  aria-label={`Show ${item.name}`}
                  aria-current={index === activeIndex ? "true" : undefined}
                  onClick={() => setActiveIndex(index)}
                />
              ))}
            </div>
            <button type="button" aria-label={userPaused ? "Resume slideshow" : "Pause slideshow"} onClick={() => setUserPaused((value) => !value)}>\n              {userPaused ? <Play size={16} aria-hidden="true" /> : <Pause size={16} aria-hidden="true" />}\n            </button>\n            <button type="button" aria-label="Previous business" onClick={() => move(-1)}>
              <ArrowLeft size={17} aria-hidden="true" />
            </button>
            <button type="button" aria-label="Next business" onClick={() => move(1)}>
              <ArrowRight size={17} aria-hidden="true" />
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}
