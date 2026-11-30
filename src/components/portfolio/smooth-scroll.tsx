"use client";

import Script from "next/script";
import { createElement } from "react";

export type ScrollPage = "home" | "work" | "project";

export function SmoothScroll({ page }: { page: ScrollPage }) {
  return <>
    {createElement("smooth-scroll", { page, hidden: true })}
    <Script id="portfolio-smooth-scroll" src="/animations/smooth-scroll.js" type="module" strategy="afterInteractive" />
  </>;
}
