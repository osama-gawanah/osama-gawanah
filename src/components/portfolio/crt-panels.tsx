"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowLeft, ArrowUpRight, Menu } from "lucide-react";
import Image from "next/image";
import Link from "next/link";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, KeyboardEvent, MouseEvent } from "react";
import type { PortfolioChannel } from "@/data/portfolio";
import { CrtGlass } from "./crt-glass";
import styles from "./crt.module.css";

export const channelNumber = (index: number) => String(index + 1).padStart(2, "0");

export function CrtBoot({ name, progress, leaving }: { name: string; progress: number; leaving: boolean }) {
  const remaining = 100 - Math.floor(progress * 0.4) * 2.5;

  return (
    <div className={styles.boot} data-leaving={leaving} role="progressbar" aria-label="Loading the room" aria-valuenow={progress}>
      <div className={styles.bootPicture}>
        <div className={styles.tube}>
          <div className={styles.menuHead}>
            <span className={styles.menuBrand}><span className={styles.menuMark} aria-hidden="true">OG</span> {name.toUpperCase()} <i className={styles.cursor} aria-hidden="true">■</i></span>
          </div>
          <div className={styles.bootMiddle}>
            <p>LOADING<span className={styles.dots} aria-hidden="true">…</span></p>
            <div className={styles.bootBar}><i style={{ clipPath: `inset(0 ${remaining}% 0 0)` }} /></div>
            <output aria-live="off">{progress}%</output>
          </div>
        </div>
        <CrtGlass />
      </div>
      {leaving && <span className={styles.bootBeam} aria-hidden="true" />}
    </div>
  );
}

const menuEntries = [
  { title: "Home", href: "#home" },
  { title: "The work", href: "#work", tune: true },
  { title: "About me", href: "#about" },
  { title: "Resume", href: "/resume" },
  { title: "Blog", href: "/blog" },
] as const;

export function CrtMenu({ name, count, active, contactHref, close, navigate }: {
  name: string;
  count: number;
  active: "Home" | "The work" | "About me" | null;
  contactHref: string;
  close(): void;
  navigate(event: MouseEvent<HTMLAnchorElement>, href: string, tune: boolean): void;
}) {
  const entries = useRef<HTMLUListElement>(null);
  const [time, setTime] = useState("");

  useEffect(() => {
    const sync = () => setTime(new Date().toLocaleTimeString([], { hour: "2-digit", minute: "2-digit", hour12: false }));
    sync();
    const interval = window.setInterval(sync, 15000);
    const frame = requestAnimationFrame(() => {
      const link = entries.current?.querySelector<HTMLAnchorElement>("a[aria-current]") ?? entries.current?.querySelector("a");
      link?.focus({ preventScroll: true });
    });
    return () => { window.clearInterval(interval); cancelAnimationFrame(frame); };
  }, [active]);

  function moveFocus(event: KeyboardEvent<HTMLUListElement>) {
    if (!entries.current || !["ArrowUp", "ArrowDown", "Home", "End"].includes(event.key)) return;
    const links = Array.from(entries.current.querySelectorAll("a"));
    const current = links.indexOf(document.activeElement as HTMLAnchorElement);
    const offset = event.key === "ArrowDown" ? 1 : -1;
    const next = event.key === "Home" ? 0 : event.key === "End" ? links.length - 1 : (current + offset + links.length) % links.length;
    event.preventDefault();
    links[next]?.focus();
  }

  return (
    <div className={styles.menu}>
      <div className={styles.tube}>
        <div className={styles.menuHead}>
          <span className={styles.menuBrand}><span className={styles.menuMark} aria-hidden="true">OG</span> {name.toUpperCase()} <i className={styles.cursor} aria-hidden="true">■</i></span>
          <span>{time}</span>
        </div>
        <ul className={styles.entries} ref={entries} onKeyDown={moveFocus}>
          {[...menuEntries, { title: "Contact", href: contactHref }].map((entry, index) => (
            <li key={entry.title} style={{ "--delay": index } as CSSProperties}>
              <Link
                href={entry.href}
                aria-current={active === entry.title ? "location" : undefined}
                onPointerEnter={(event) => { if (event.pointerType === "mouse") event.currentTarget.focus({ preventScroll: true }); }}
                onClick={(event) => navigate(event, entry.href, "tune" in entry)}
              >
                <span className={styles.caret} aria-hidden="true">&gt;</span>{entry.title.toUpperCase()}
              </Link>
            </li>
          ))}
        </ul>
        <div className={styles.menuFoot}>
          <div className={styles.menuKeys}>
            <span className={styles.fine}>[↑↓] NAVIGATE</span><span className={styles.fine}>[ENTER] SELECT</span>
            <span className={styles.tap}>TAP TO SELECT</span>
            <button className={styles.menuClose} type="button" aria-label="Close the menu" onClick={close}>
              <span className={styles.fine}>[ESC] CLOSE</span><span className={styles.tap}>[X] CLOSE</span>
            </button>
          </div>
          <span>{String(count).padStart(2, "0")} CH</span>
        </div>
      </div>
      <CrtGlass />
    </div>
  );
}

export function CrtProject({ project, index, name, menuOpen, openMenu }: {
  project: PortfolioChannel;
  index: number;
  name: string;
  menuOpen: boolean;
  openMenu(trigger: HTMLButtonElement): void;
}) {
  const [ready, setReady] = useState(false);

  return (
    <div className={styles.set} aria-hidden={menuOpen || undefined}>
      <div className={styles.picture} data-channel={project.key} data-live={project.embed}>
        {!ready && <Image fill unoptimized src={project.texture} alt={`${project.name} website preview`} sizes="100vw" />}
        {project.embed && (
          <iframe
            src={project.href}
            title={`${project.name} live website`}
            sandbox="allow-scripts allow-same-origin allow-forms allow-popups allow-downloads"
            data-ready={ready}
            tabIndex={ready ? 0 : -1}
            onLoad={() => setReady(true)}
          />
        )}
      </div>
      <nav className={styles.console} aria-label="TV controls">
        <div className={styles.side}>
          <span className={styles.plate}><span className={styles.ident} aria-hidden="true">OG</span><span className={styles.plateName}>{name}</span></span>
          <span className={styles.tuned} aria-label={`Channel ${channelNumber(index)} · ${project.name}`}><span>{channelNumber(index)}</span><span>{project.name.toUpperCase()}</span></span>
          <i className={styles.slots} aria-hidden="true" />
        </div>
        <Dialog.Close className={styles.back} aria-label="Back to the room"><ArrowLeft size={18} aria-hidden="true" /> Back to the room</Dialog.Close>
        <div className={styles.side}>
          <i className={styles.slots} aria-hidden="true" />
          <div className={styles.keys}>
            <button type="button" aria-haspopup="dialog" onClick={(event) => openMenu(event.currentTarget)}><Menu size={16} aria-hidden="true" /> Menu</button>
            <a href={project.href} target="_blank" rel="noopener noreferrer">Open website <ArrowUpRight size={14} aria-hidden="true" /></a>
          </div>
          <span className={styles.dials} aria-hidden="true"><i className={styles.led} /><i className={styles.knob} /><i className={styles.knob} /></span>
        </div>
      </nav>
    </div>
  );
}
