"use client";

import { usePortfolioLocale } from "@/i18n/portfolio-locale";
// The original scene initializes once per document; page links keep native navigation.
import { useTheme } from "next-themes";
import { useEffect, useRef, useState } from "react";
import { profile } from "@/data/portfolio";
import { PortfolioNavigation } from "./portfolio-navigation";
import { SiteFooter } from "./site-footer";
import { SmoothScroll, type ScrollPage } from "./smooth-scroll";

function Dialog({ open, onClose, className, label, dir, children }: { open: boolean; onClose: () => void; className: string; label: string; dir: "ltr" | "rtl"; children: React.ReactNode }) {
  const ref = useRef<HTMLDialogElement>(null);
  useEffect(() => {
    const dialog = ref.current;
    if (!dialog) return;
    const previousOverflow = document.body.style.overflow;
    const previousRootOverflow = document.documentElement.style.overflow;
    if (open && !dialog.open) dialog.showModal();
    if (open) { document.body.style.overflow = "hidden"; document.documentElement.style.overflow = "hidden"; }
    if (!open && dialog.open) dialog.close();
    return () => { if (dialog.open) dialog.close(); if (open) { document.body.style.overflow = previousOverflow; document.documentElement.style.overflow = previousRootOverflow; } };
  }, [open]);
  return <dialog dir={dir} ref={ref} className={className} aria-label={label} data-lenis-prevent="" onCancel={onClose} onClose={onClose} onClick={e => { if (e.target === ref.current) { const r = ref.current.getBoundingClientRect(); if (e.clientX < r.left || e.clientX > r.right || e.clientY < r.top || e.clientY > r.bottom) onClose(); } }}>{children}</dialog>;
}



function SiteMenu({ open, onClose }: { open: boolean; onClose: () => void }) {
  const { copy, href, direction } = usePortfolioLocale();
  const menuGroups = [
    { id: "pages", name: copy.pages, rows: [{ name: copy.home, value: "/", href: href("/") }, { name: copy.work, value: "/work", href: href("/work") }, { name: copy.about, value: "/#about", href: href("/#about") }, { name: copy.cv, value: "/cv", href: href("/cv") }] },
    { id: "contact", name: copy.contactLabel, rows: [{ name: copy.email, value: profile.email, href: `mailto:${profile.email}` }] },
    { id: "social", name: copy.accounts, rows: [{ name: copy.whatsapp, value: "WhatsApp", href: profile.whatsapp }, { name: copy.linkedin, value: "osama-jawana", href: profile.linkedin }] },
    { id: "color", name: copy.colors, rows: [{ name: copy.backgroundColor, value: "FFFCFC", dark: "141414" }, { name: copy.textColor, value: "2E2E2E", dark: "ECE8DF" }, { name: copy.accentColor, value: "C9370A", dark: "C9370A" }] },
  ];
  const { resolvedTheme, setTheme } = useTheme();
  const [filter, setFilter] = useState<string[]>([]);
  const [sidebar, setSidebar] = useState(true);
  function toggleFilter(id: string) { setFilter(previous => previous.includes(id) ? previous.filter(x => x !== id) : [...previous, id]); }
  return <Dialog open={open} onClose={onClose} className={`site-menu ${sidebar ? "" : "site-menu--collapsed"}`} dir={direction} label={copy.menu}>
    <aside className="menu-sidebar"><h2>{copy.menu}</h2><button role="checkbox" aria-checked={!filter.length} onClick={() => setFilter([])} className={!filter.length ? "selected" : ""}>{copy.all} <small>{menuGroups.reduce((total, group) => total + group.rows.length, 0)}</small></button>{menuGroups.map(g => <button key={g.id} role="checkbox" aria-checked={filter.includes(g.id)} className={filter.includes(g.id) ? "selected" : ""} onClick={() => toggleFilter(g.id)}>{g.name}</button>)}</aside>
    <div className="menu-content"><div className="menu-toolbar"><button aria-label={copy.groups} aria-expanded={sidebar} onClick={() => setSidebar(x => !x)}>◫</button><button className="icon-button" aria-label={copy.closeMenu} onClick={onClose}>×</button></div><div className="menu-scroll"><div className="menu-table-head"><span>{copy.nameColumn}</span><button onClick={() => setTheme("light")} role="radio" aria-checked={resolvedTheme === "light"}><i className={resolvedTheme === "light" ? "on" : ""} />{copy.light}</button><button onClick={() => setTheme("dark")} role="radio" aria-checked={resolvedTheme === "dark"}><i className={resolvedTheme === "dark" ? "on" : ""} />{copy.dark}</button></div>
    {menuGroups.filter(g => !filter.length || filter.includes(g.id)).map(group => <section className="menu-group" key={group.id}><h3>{group.name}</h3>{group.rows.map(row => {
      const cells = <><span className="menu-row-name"><span aria-hidden="true">{group.id === "color" ? "◉" : "T"}</span>{row.name}</span><span><code>{row.value}</code></span><span><code>{"dark" in row ? row.dark : row.value}</code></span></>;
      if ("href" in row) return <a key={row.name} className="menu-row" href={row.href!} target={row.href?.startsWith("https:") ? "_blank" : undefined} rel={row.href?.startsWith("https:") ? "noopener noreferrer" : undefined} onClick={onClose}>{cells}</a>;
      return <div key={row.name} className="menu-row">{cells}</div>;
    })}</section>)}</div></div>
  </Dialog>;
}

function Cursor() {
  const ref = useRef<HTMLDivElement>(null);
  useEffect(() => {
    if (!matchMedia("(pointer:fine) and (prefers-reduced-motion:no-preference)").matches) return;
    const element = ref.current!;
    let x = -100, y = -100, targetX = -100, targetY = -100, frame = 0;
    const move = (e: PointerEvent) => { targetX = e.clientX; targetY = e.clientY; element.style.opacity = "1"; };
    const leave = () => { element.style.opacity = "0"; };
    function tick() { x += (targetX - x) * .28; y += (targetY - y) * .28; element.style.transform = `translate3d(${x - 24}px,${y - 24}px,0)`; frame = requestAnimationFrame(tick); }
    window.addEventListener("pointermove", move, { passive: true }); document.documentElement.addEventListener("pointerleave", leave); frame = requestAnimationFrame(tick);
    return () => { window.removeEventListener("pointermove", move); document.documentElement.removeEventListener("pointerleave", leave); cancelAnimationFrame(frame); };
  }, []);
  return <div className="portfolio-cursor" ref={ref} aria-hidden="true" />;
}


export function PortfolioShell({ children, scrollPage }: { children: React.ReactNode; scrollPage?: ScrollPage }) {
  const { copy } = usePortfolioLocale();
  const [menu, setMenu] = useState(false);
  return <div className="portfolio-frame"><a className="skip-link" href="#main-content">{copy.skip}</a><PortfolioNavigation menuOpen={menu} onMenuOpen={() => setMenu(true)} />{children}<SiteFooter /><SiteMenu open={menu} onClose={() => setMenu(false)} /><div className="edge-blur" aria-hidden="true"><i /><i /><i /></div><Cursor />{scrollPage ? <SmoothScroll page={scrollPage} /> : null}</div>;
}
