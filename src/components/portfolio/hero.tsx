"use client";

import { usePortfolioLocale } from "@/i18n/portfolio-locale";
import { useTheme } from "next-themes";
import { useEffect, useRef } from "react";
import type { CSSProperties } from "react";
import { heroConfig, profile } from "@/data/portfolio";
import { SocialIcon } from "./social-icon";

function AsciiBackground() {
  const host = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const renderer = useRef<{ dispose(): void; wake(): void } | null>(null);
  const config = useRef<Record<string, unknown>>({});
  const { resolvedTheme } = useTheme();
  useEffect(() => {
    let cancelled = false;
    const mobile = matchMedia("(max-width:809.98px)");
    async function initialize() {
      const { createHeroRenderer, normalizeHeroConfig } = await import("@/lib/portfolio/hero-renderer");
      if (cancelled || !host.current || !canvas.current) return;
      function update() {
        config.current = normalizeHeroConfig({ ...heroConfig, lightMode: document.documentElement.classList.contains("light"), mask: mobile.matches ? null : { band: 480, fade: 185, curve: .52, shift: 81, motion: 1.1, top: 72 } });
        renderer.current?.wake();
      }
      update();
      try { renderer.current = createHeroRenderer(host.current, canvas.current, config); }
      catch { renderer.current = null; }
      if (!renderer.current) host.current.dataset.fallback = "true";
      const observer = new MutationObserver(update);
      observer.observe(document.documentElement, { attributes: true, attributeFilter: ["class"] });
      mobile.addEventListener("change", update);
      cleanup = () => { observer.disconnect(); mobile.removeEventListener("change", update); renderer.current?.dispose(); renderer.current = null; };
    }
    let cleanup = () => {};
    initialize();
    return () => { cancelled = true; cleanup(); };
  }, []);
  useEffect(() => { renderer.current?.wake(); }, [resolvedTheme]);
  return <div className="hc__ascii-frame absolute inset-0 -z-[1] overflow-clip [mask-image:linear-gradient(to_bottom,#000_calc(100%_-_var(--hc-fade)),transparent)] max-[809px]:relative max-[809px]:[inset:auto] max-[809px]:z-auto max-[809px]:flex-[0_0_360px] max-[809px]:[margin:auto_-16px_0] max-[809px]:self-stretch max-[809px]:border-t-[24px] max-[809px]:border-solid max-[809px]:border-transparent max-[809px]:[mask-image:linear-gradient(transparent,#000_35%,#000_calc(100%_-_96px),transparent)]" aria-hidden="true"><div className="hc__ascii absolute block [inset:0_0_auto] h-[calc(100%_+_var(--ha-shift,81)*1%)] max-[809px]:h-full data-[fallback]:[background:radial-gradient(ellipse_at_0%_40%,#0011ff88,transparent_55%)]" ref={host}><canvas className="absolute inset-0 block h-full w-full" ref={canvas} /></div></div>;
}

export function Hero() {
  const { copy, direction } = usePortfolioLocale();
  const title = useRef<HTMLHeadingElement>(null);
  useEffect(() => {
    let alive = true;
    let disconnect = () => {};
    import("@/lib/portfolio/hero-renderer").then(async ({ fitHeroTitle }) => {
      await document.fonts.ready;
      if (!alive || !title.current) return;
      const element = title.current;
      const resize = () => fitHeroTitle(element);
      resize();
      const observer = new ResizeObserver(resize);
      observer.observe(element.parentElement!);
      disconnect = () => observer.disconnect();
    });
    return () => { alive = false; disconnect(); };
  }, []);
  return <section className="hc relative isolate z-[5] flex min-h-[100svh] w-full flex-col items-start pt-[104px] px-[var(--hc-side)] pb-[calc(var(--ha-height,480px)_+_24px)] text-[var(--ink)] [--hc-soft:color-mix(in_srgb,var(--ink)_42%,var(--paper))] [--hc-muted:var(--muted-ink)] [--hc-gutter:28px] [--hc-fade:140px] [--hc-side:max(var(--hc-gutter),calc((100%_-_var(--site-max))/2))] [background:linear-gradient(to_bottom,var(--paper)_calc(100%_-_var(--hc-fade)),transparent)] max-[809px]:[--hc-gutter:16px] max-[809px]:[--hc-fade:96px] max-[809px]:pt-32 max-[809px]:pb-0" dir={direction} aria-labelledby="hero-title" style={{ "--ha-height": "480px", "--ha-shift": 81 } as CSSProperties}>
    <nav className="hc__accounts flex flex-wrap gap-x-5 gap-y-1 mb-5 text-[15px] leading-[1.5] max-[809px]:gap-x-4 max-[809px]:gap-y-0 max-[809px]:text-sm max-[809px]:leading-[1.5] max-[479px]:gap-x-3 max-[479px]:text-xs max-[479px]:leading-[1.5] animate-hero-enter [animation-delay:calc(var(--i,0)*60ms)]" aria-label={copy.accounts} style={{ "--i": 0 } as CSSProperties}><a className="hc__account inline-flex min-h-8 items-center gap-[7px] text-[var(--hc-muted)] no-underline transition-colors duration-200 hover:text-[var(--ink)] [&:hover_span]:underline [&:hover_span]:underline-offset-4 max-[479px]:gap-[5px]" href={profile.whatsapp} target="_blank" rel="noopener noreferrer" aria-label={copy.whatsapp}><SocialIcon type="whatsapp" /><span dir="ltr">WhatsApp</span></a><a className="hc__account inline-flex min-h-8 items-center gap-[7px] text-[var(--hc-muted)] no-underline transition-colors duration-200 hover:text-[var(--ink)] [&:hover_span]:underline [&:hover_span]:underline-offset-4 max-[479px]:gap-[5px]" href={profile.linkedin} target="_blank" rel="noopener noreferrer" aria-label={copy.linkedin}><SocialIcon type="linkedin" /><span dir="ltr">osama-jawana</span></a><a className="hc__account inline-flex min-h-8 items-center gap-[7px] text-[var(--hc-muted)] no-underline transition-colors duration-200 hover:text-[var(--ink)] [&:hover_span]:underline [&:hover_span]:underline-offset-4 max-[479px]:gap-[5px]" href={`mailto:${profile.email}`}><SocialIcon type="email" /><span dir="ltr">{profile.email}</span></a></nav>
    <h1 className="hc__title font-normal leading-[1.22] tracking-normal [font-family:var(--title-font)] [font-synthesis:none] text-[length:clamp(52px,6.4vw,104px)] max-[809px]:text-[length:clamp(40px,12vw,56px)] max-[809px]:leading-[1.25]" id="hero-title" ref={title} aria-label={copy.title}><span className="hc__line block animate-hero-enter [animation-delay:calc(var(--i,0)*60ms)]" style={{ "--i": 1 } as CSSProperties}><span className="hc__word" data-word={copy.heroWords[0]}>{copy.heroDisplay[0]}</span>{" "}<span className="hc__word" data-word={copy.heroWords[1]}>{copy.heroDisplay[1]}</span></span><span className="hc__line block animate-hero-enter [animation-delay:calc(var(--i,0)*60ms)]" style={{ "--i": 2 } as CSSProperties}><span className="hc__word" data-word={copy.heroWords[2]}>{copy.heroDisplay[2]}</span>{" "}<span className="hc__word text-[var(--hc-soft)]" data-word={copy.heroWords[3]}>{copy.heroDisplay[3]}</span></span></h1>
    <p className="hc__lede !mt-8 max-w-[34em] text-pretty text-[var(--hc-muted)] text-[length:clamp(18px,1.45vw,21px)] leading-[1.85] max-[809px]:text-[17px] max-[809px]:leading-[1.85] animate-hero-enter [animation-delay:calc(var(--i,0)*60ms)]" style={{ "--i": 3 } as CSSProperties}>{copy.intro}</p><div className="hc__actions mt-8 flex flex-wrap gap-2.5 max-[809px]:w-full animate-hero-enter [animation-delay:calc(var(--i,0)*60ms)]" style={{ "--i": 4 } as CSSProperties}><a className="inline-flex min-h-12 items-center justify-center rounded-full border border-solid border-transparent text-base font-medium leading-none no-underline [font-family:'thmanyah_sans_Medium',sans-serif] min-w-[240px] px-6 text-white [background:linear-gradient(var(--accent-brand),var(--accent-brand))_padding-box,linear-gradient(#fff6,#fff0)_border-box_var(--accent-brand)] [box-shadow:inset_0_0_6px_2px_#ffffff3d,0_0_0_1px_var(--accent-brand),0_3px_6px_#0003] [transition:box-shadow_.2s,transform_.2s,filter_.2s] hover:brightness-90 active:translate-y-px max-[809px]:min-w-0 max-[809px]:flex-auto max-[809px]:px-3.5" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">{copy.contact}</a><a className="inline-flex min-h-12 items-center justify-center rounded-full border border-solid border-transparent text-base font-medium leading-none no-underline [font-family:'thmanyah_sans_Medium',sans-serif] min-w-0 bg-transparent px-5 text-[var(--ink)] hover:[background:color-mix(in_srgb,var(--ink)_6%,transparent)] max-[809px]:flex-none" href="#about">{copy.about}</a></div><AsciiBackground />
  </section>;
}
