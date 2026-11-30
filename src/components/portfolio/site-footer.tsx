"use client";

import Image from "next/image";
import { usePortfolioLocale } from "@/i18n/portfolio-locale";
import Script from "next/script";
import { createElement } from "react";
import { profile } from "@/data/portfolio";
import { SocialIcon } from "./social-icon";

export function SiteFooter() {
  const { copy, direction, href } = usePortfolioLocale();
  return <footer className="ft" dir={direction} id="contact">
    {createElement("footer-edge", { class: "ft__edge", "aria-hidden": "true" }, <canvas />)}
    <div className="ft__stage">
      <div className="ft__scene" aria-hidden="true">
        {createElement("sand-mark", { class: "ft__grains", "data-src": profile.footerLogo }, <canvas />)}
      </div>
      <div className="ft__mark-zone" aria-hidden="true">
        <div className="ft__mark" style={{ aspectRatio: "1" }}>
          <Image unoptimized src={profile.footerLogo} alt="" width={176} height={176} />
        </div>
      </div>
      <div className="ft__top">
        <div className="ft__brand">
          <a className="ft__logo" href={href("/")}><Image unoptimized src={profile.logo} alt="" width={28} height={28} /><span>{copy.name}</span></a>
          <p className="ft__about">{copy.footer}</p>
        </div>
        <div className="ft__cols">
          <nav aria-labelledby="footer-pages-title">
            <h2 className="ft__label" id="footer-pages-title">{copy.pages}</h2>
            <ul className="ft__list"><li><a href={href("/")}>{copy.home}</a></li><li><a href={href("/work")}>{copy.work}</a></li><li><a href={href("/#about")}>{copy.about}</a></li></ul>
          </nav>
          <div><h2 className="ft__label">{copy.contactLabel}</h2><ul className="ft__list">
            <li><a className="ft__contact" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">{copy.contact}</a></li>
            <li><a href={`mailto:${profile.email}`} dir="ltr">{profile.email}</a></li>
          </ul></div>
          <div><h2 className="ft__label">{copy.locationLabel}</h2><ul className="ft__list"><li><span>{copy.location}</span></li></ul></div>
        </div>
      </div>
      <div className="ft__base">
        <span>© 2026 {copy.name}. {copy.rights}</span>
        <div className="ft__end">
          <ul className="ft__social" aria-label={copy.contactLabel}>
            <li><a aria-label={copy.whatsapp} href={profile.whatsapp} target="_blank" rel="noopener noreferrer"><SocialIcon type="whatsapp" /></a></li>
            <li><a aria-label={copy.linkedin} href={profile.linkedin} target="_blank" rel="noopener noreferrer"><SocialIcon type="linkedin" /></a></li>
          </ul>
          <button type="button" className="ft__to-top" onClick={() => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" })}>{copy.backToTop}<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" /></svg></button>
        </div>
      </div>
      <div className="ft__floor" />
    </div>
    <Script id="portfolio-footer" src="/animations/footer-native.js" type="module" strategy="afterInteractive" />
  </footer>;
}
