"use client";

import Image from "next/image";
import Script from "next/script";
import { createElement } from "react";
import { profile } from "@/data/portfolio";
import { SocialIcon } from "./social-icon";

export function SiteFooter() {
  return <footer className="ft" dir="rtl" id="contact">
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
          <a className="ft__logo" href="/"><Image unoptimized src={profile.logo} alt="" width={28} height={28} /><span>{profile.name}</span></a>
          <p className="ft__about">{profile.footer}</p>
        </div>
        <div className="ft__cols">
          <nav aria-labelledby="footer-pages-title">
            <h2 className="ft__label" id="footer-pages-title">الصفحات</h2>
            <ul className="ft__list"><li><a href="/">الرئيسية</a></li><li><a href="/work">الأعمال</a></li><li><a href="/#about">نبذة</a></li></ul>
          </nav>
          <div><h2 className="ft__label">التواصل</h2><ul className="ft__list">
            <li><a className="ft__contact" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">تواصل</a></li>
            <li><a href={`mailto:${profile.email}`} dir="ltr">{profile.email}</a></li>
          </ul></div>
          <div><h2 className="ft__label">الموقع</h2><ul className="ft__list"><li><span>{profile.location}</span></li></ul></div>
        </div>
      </div>
      <div className="ft__base">
        <span>© 2026 {profile.name}. جميع الحقوق محفوظة</span>
        <div className="ft__end">
          <ul className="ft__social" aria-label="التواصل">
            <li><a aria-label="واتساب" href={profile.whatsapp} target="_blank" rel="noopener noreferrer"><SocialIcon type="whatsapp" /></a></li>
            <li><a aria-label="لينكدإن" href={profile.linkedin} target="_blank" rel="noopener noreferrer"><SocialIcon type="linkedin" /></a></li>
          </ul>
          <button type="button" className="ft__to-top" onClick={() => window.scrollTo({ top: 0, behavior: matchMedia("(prefers-reduced-motion:reduce)").matches ? "auto" : "smooth" })}>للأعلى<svg viewBox="0 0 16 16" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="1.6" aria-hidden="true"><path d="M8 13V3M3.5 7.5 8 3l4.5 4.5" /></svg></button>
        </div>
      </div>
      <div className="ft__floor" />
    </div>
    <Script id="portfolio-footer" src="/animations/footer-native.js" type="module" strategy="afterInteractive" />
  </footer>;
}
