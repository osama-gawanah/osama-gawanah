"use client";

import Image from "next/image";
import { useEffect, useRef } from "react";
import { profile } from "@/data/portfolio";
import { createNavigationVisibility } from "@/lib/portfolio/navigation-scroll";

export function PortfolioNavigation({ menuOpen, onMenuOpen }: { menuOpen: boolean; onMenuOpen: () => void }) {
  const nav = useRef<HTMLDivElement>(null);
  useEffect(() => {
    const element = nav.current;
    if (!element) return;
    const isAway = createNavigationVisibility(window.scrollY);
    let frame = 0;
    const update = () => { frame = 0; element.toggleAttribute("data-away", isAway(window.scrollY)); };
    const scroll = () => { if (!frame) frame = requestAnimationFrame(update); };
    window.addEventListener("scroll", scroll, { passive: true });
    return () => { window.removeEventListener("scroll", scroll); cancelAnimationFrame(frame); };
  }, []);

  return (
    <div id="nav" className="portfolio-nav fixed inset-x-0 top-0 z-30 opacity-100 pointer-events-auto [transition:transform_.35s_cubic-bezier(.22,1,.36,1),opacity_.2s_ease] [&[data-away]:not(:focus-within)]:[transform:translate3d(0,calc(-100%_-_16px),0)] [&[data-away]:not(:focus-within)]:opacity-0 [&[data-away]:not(:focus-within)]:pointer-events-none print:hidden" ref={nav}>
    <nav className="site-nav flex items-center justify-between py-3 pl-[29px] pr-7 [direction:ltr] bg-[var(--token-42f80aff-dba9-4139-a7fa-d3b714fb3c4c)] [transition:background_.7s] max-[809px]:px-4" aria-label={profile.name}>
    <div className="flex items-center gap-2">
    <button className="flex h-11 w-11 -ml-2.5 flex-col items-center justify-center gap-[7px] rounded-full border-0 bg-transparent text-[var(--token-a144ca9a-12e3-46e4-b229-581c790c0a65)] hover:bg-[var(--surface)] [&>span]:h-0.5 [&>span]:w-6 [&>span]:rounded-sm [&>span]:bg-current" aria-label="القائمة" aria-haspopup="dialog" aria-expanded={menuOpen} onClick={onMenuOpen}>
    <span />
    <span />
    </button>
    <a className="inline-flex h-10 items-center justify-center rounded-full border border-solid border-transparent px-[18px] text-base leading-[inherit] text-white no-underline [font-family:'thmanyah_sans_Bold',sans-serif] [background:linear-gradient(var(--accent-brand),var(--accent-brand))_padding-box,linear-gradient(#fff6,#fff0)_border-box_var(--accent-brand)] [box-shadow:inset_0_0_6px_2px_#ffffff3d,0_0_0_1px_var(--accent-brand),0_3px_6px_#0003] [transition:box-shadow_.2s,transform_.2s,filter_.2s] hover:brightness-90 active:translate-y-px" href={profile.whatsapp} target="_blank" rel="noopener noreferrer">تواصل</a>
    </div>
    <a href="/" className="group/logo flex items-center gap-3 text-xl leading-[1.4] text-[var(--token-a144ca9a-12e3-46e4-b229-581c790c0a65)] no-underline [direction:ltr] [font-family:'thmanyah_sans_Bold',sans-serif] max-[809px]:gap-2 max-[809px]:text-lg max-[809px]:leading-[1.4]">
    <span>{profile.name}</span>
    <span className="relative block h-[42px] w-[42px] overflow-hidden rounded-[10px] max-[809px]:h-9 max-[809px]:w-9">
    <Image unoptimized className="absolute inset-0 h-full w-full object-cover [transition:opacity_.35s,transform_.5s] group-hover/logo:opacity-0" src={profile.logo} width={42} height={42} alt="" />
    <Image unoptimized className="absolute inset-0 h-full w-full scale-[.8] -rotate-[10deg] object-cover opacity-0 [transition:opacity_.35s,transform_.5s] group-hover/logo:scale-100 group-hover/logo:rotate-0 group-hover/logo:opacity-100" src={profile.hoverLogo} width={42} height={42} alt="" />
    </span>
    </a>
    </nav>
    </div>
  );
}
