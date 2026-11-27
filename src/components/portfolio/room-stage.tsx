"use client";

import * as Dialog from "@radix-ui/react-dialog";
import { ArrowDown, ArrowLeft, ArrowRight, Code, Menu, X } from "lucide-react";
import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { CSSProperties, MouseEvent, PointerEvent, ReactNode } from "react";
import type { PortfolioChannel } from "@/data/portfolio";
import { DATA } from "@/data/resume";
import { Icons } from "@/components/icons";
import profile from "./about-profile.module.css";
import { channelNumber, CrtBoot, CrtMenu, CrtProject } from "./crt-panels";
import crt from "./crt.module.css";
import styles from "./portfolio.module.css";

type Scene = {
  start(): void;
  pick(x: number, y: number): number;
  seek(progress: number, index: number): void;
  highlight(index: number, active: boolean): void;
  inspect(index: number | null): void;
  pause(value: boolean): void;
  dispose(): void;
};

type SceneModule = {
  mountScene(canvas: HTMLCanvasElement, options: {
    images: string[];
    name: string;
    onReady(): void;
    onError(error: unknown): void;
    onMotion(progress: number, inspecting: boolean): void;
    onTexturesLoaded(count: number): void;
  }): Scene;
};

const sceneModuleUrl = "/portfolio/scene.js";
const flightDistance = 1.12;
const channelDistance = 0.53;
const tourDuration = 2400;
const bootDuration = 560;
const powerOffDuration = 620;

function smoothstep(start: number, end: number, value: number) {
  const fraction = Math.min(1, Math.max(0, (value - start) / (end - start)));
  return fraction * fraction * (3 - 2 * fraction);
}

function isAboutHash(hash: string) {
  return hash === "#about" || hash.startsWith("#about-");
}

const socialItems = [
  { name: "LinkedIn", url: DATA.contact.social.LinkedIn.url, Icon: Icons.linkedin },
  { name: "GitHub", url: DATA.contact.social.GitHub.url, Icon: Icons.github },
  { name: "WhatsApp", url: DATA.contact.social.WhatsApp.url, Icon: Icons.whatsapp },
];

export function RoomStage({ name, location, contactHref, channels, about }: { name: string; location: string; contactHref: string; channels: PortfolioChannel[]; about: ReactNode }) {
  const track = useRef<HTMLElement>(null);
  const stage = useRef<HTMLDivElement>(null);
  const workAnchor = useRef<HTMLDivElement>(null);
  const hero = useRef<HTMLDivElement>(null);
  const tuning = useRef<HTMLDivElement>(null);
  const hoverLabel = useRef<HTMLDivElement>(null);
  const canvas = useRef<HTMLCanvasElement>(null);
  const scene = useRef<Scene | null>(null);
  const updateScenePause = useRef<(() => void) | null>(null);
  const roomState = useRef({ progress: 0, index: 0 });
  const restoreFocus = useRef<HTMLElement | null>(null);
  const aboutVisible = useRef(false);
  const tourFrame = useRef(0);
  const menuButton = useRef<HTMLButtonElement>(null);
  const tvMenuButton = useRef<HTMLButtonElement | null>(null);
  const pointerDown = useRef<{ x: number; y: number } | null>(null);
  const [motionPreference, setMotionPreference] = useState<boolean>();
  const motion = motionPreference === true;
  const [render, setRender] = useState<"loading" | "switching" | "ready" | "fallback">("loading");
  const [bootProgress, setBootProgress] = useState(0);
  const [view, setView] = useState({ phase: "home", index: 0 });
  const [projectIndex, setProjectIndex] = useState<number | null>(null);
  const [menuOpen, setMenuOpen] = useState(false);
  const [aboutOpen, setAboutOpen] = useState(false);
  const [hover, setHover] = useState(-1);
  const lastChannel = channels.length - 1;
  const lastChannelStop = flightDistance + channelDistance * lastChannel;

  useEffect(() => {
    const media = window.matchMedia("(prefers-reduced-motion: reduce)");
    const sync = () => {
      if (!media.matches) {
        setBootProgress(0);
        setRender("loading");
      }
      setMotionPreference(!media.matches);
    };
    sync();
    media.addEventListener("change", sync);
    return () => media.removeEventListener("change", sync);
  }, []);

  useEffect(() => {
    function syncAbout() {
      const open = isAboutHash(window.location.hash);
      if (open) {
        cancelAnimationFrame(tourFrame.current);
        setMenuOpen(false);
        setProjectIndex(null);
        scene.current?.inspect(null);
      }
      setAboutOpen(open);
    }

    syncAbout();
    window.addEventListener("hashchange", syncAbout);
    return () => window.removeEventListener("hashchange", syncAbout);
  }, []);

  useEffect(() => {
    aboutVisible.current = aboutOpen;
    updateScenePause.current?.();
    if (!aboutOpen) return;
    const frame = requestAnimationFrame(() => {
      document.getElementById("about-title")?.focus({ preventScroll: true });
    });
    return () => cancelAnimationFrame(frame);
  }, [aboutOpen]);

  useEffect(() => {
    function stopTour(event?: Event) {
      if (event instanceof KeyboardEvent && !["ArrowUp", "ArrowDown", "PageUp", "PageDown", "Home", "End", " "].includes(event.key)) return;
      cancelAnimationFrame(tourFrame.current);
    }
    window.addEventListener("wheel", stopTour, { passive: true });
    window.addEventListener("touchstart", stopTour, { passive: true });
    window.addEventListener("keydown", stopTour);
    return () => {
      stopTour();
      window.removeEventListener("wheel", stopTour);
      window.removeEventListener("touchstart", stopTour);
      window.removeEventListener("keydown", stopTour);
    };
  }, []);

  useEffect(() => {
    if (!motion || !canvas.current || !stage.current) return;
    const element = canvas.current;
    const room = stage.current;
    let active = true;
    let visible = true;
    let failed = false;
    let engineStart = 0;
    let bootComplete = false;
    let texturesLoaded = 0;
    let fontReady = false;
    let progress = 0;
    let displayed = 0;
    let bootFrame = 0;
    let finishTimer = 0;
    const start = performance.now();
    let previous = start;
    let repeatVisit = false;
    try { repeatVisit = sessionStorage.getItem("osama-room-seen") === "1"; } catch {}

    const updatePause = () => scene.current?.pause(
      document.hidden || (engineStart > 0 && (!bootComplete || !visible || aboutVisible.current)),
    );
    updateScenePause.current = updatePause;
    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.isIntersecting;
      updatePause();
    });
    observer.observe(room);
    document.addEventListener("visibilitychange", updatePause);

    const resetTitles = () => {
      hero.current?.style.removeProperty("opacity");
      tuning.current?.style.removeProperty("opacity");
    };
    const fallback = () => {
      if (active) {
        failed = true;
        cancelAnimationFrame(bootFrame);
        window.clearTimeout(finishTimer);
        scene.current?.dispose();
        scene.current = null;
        resetTitles();
        setRender("fallback");
      }
    };

    const markFontReady = () => { fontReady = true; };
    const fontTimer = window.setTimeout(markFontReady, 1200);
    document.fonts.load('500 20px "Portfolio Inter"').then(markFontReady, markFontReady);

    function updateBoot(now: number) {
      if (!engineStart && now - start > 8000) {
        fallback();
        return;
      }
      if (engineStart && now - engineStart > 2500) texturesLoaded = channels.length;
      const elapsed = now - previous;
      previous = now;
      const loaded = (fontReady ? 10 : 0) + (engineStart ? 30 : 0) + texturesLoaded / channels.length * 60;
      const target = Math.min(loaded, (now - start) / (repeatVisit ? 1 : bootDuration) * 100);
      const speed = repeatVisit ? 1 : 0.2;
      progress = Math.min(target, progress + Math.max(speed * elapsed, (target - progress) * (1 - Math.exp(-elapsed / 50))));
      const percent = Math.floor(progress);
      if (percent !== displayed) {
        displayed = percent;
        setBootProgress(percent);
      }
      if (percent === 100) {
        finishTimer = window.setTimeout(() => {
          setRender("switching");
          finishTimer = window.setTimeout(() => {
            bootComplete = true;
            scene.current?.start();
            updatePause();
            setRender("ready");
          }, powerOffDuration);
        }, 100);
        return;
      }
      bootFrame = requestAnimationFrame(updateBoot);
    }

    bootFrame = requestAnimationFrame(updateBoot);
    (import(/* webpackIgnore: true */ sceneModuleUrl) as Promise<SceneModule>).then(({ mountScene }) => {
      if (!active || failed) return;
      scene.current = mountScene(element, {
        name,
        images: channels.map(({ texture }) => texture),
        onReady: () => {
          engineStart = performance.now();
          updatePause();
        },
        onError: fallback,
        onTexturesLoaded: (count) => { texturesLoaded = count; },
        onMotion: (progress, inspecting) => {
          const visible = inspecting ? 0 : 1;
          if (hero.current) hero.current.style.opacity = String(visible * (1 - smoothstep(0.004, 0.05, progress)));
          if (tuning.current) tuning.current.style.opacity = String(visible * smoothstep(0.9, 0.975, progress));
        },
      });
      const { progress, index } = roomState.current;
      scene.current.seek(progress, index);
      updatePause();
    }).catch(fallback);

    return () => {
      active = false;
      cancelAnimationFrame(bootFrame);
      window.clearTimeout(fontTimer);
      window.clearTimeout(finishTimer);
      observer.disconnect();
      updateScenePause.current = null;
      document.removeEventListener("visibilitychange", updatePause);
      scene.current?.dispose();
      scene.current = null;
      resetTitles();
    };
  }, [channels, motion, name]);

  useEffect(() => {
    if (!motion) {
      roomState.current = { progress: 0, index: 0 };
      setView({ phase: "home", index: 0 });
      return;
    }
    let frame = 0;

    const update = () => {
      frame = 0;
      if (!track.current || !stage.current) return;
      const offset = Math.max(0, window.scrollY - trackTop) / stageHeight;
      const progress = Math.min(offset / flightDistance, 1);
      const index = Math.min(lastChannel, Math.max(0, Math.round((offset - flightDistance) / channelDistance)));
      const phase = progress < 0.11 ? "home" : progress < 0.87 ? "flight" : "row";
      roomState.current = { progress, index };
      scene.current?.seek(progress, index);
      setView((current) => current.phase === phase && current.index === index ? current : { phase, index });
    };

    let trackTop = 0;
    let stageHeight = 1;
    const measure = () => {
      if (!track.current || !stage.current) return;
      cancelAnimationFrame(frame);
      trackTop = window.scrollY + track.current.getBoundingClientRect().top;
      stageHeight = stage.current.clientHeight;
      update();
    };
    const schedule = () => { if (!frame) frame = requestAnimationFrame(update); };
    if (window.location.hash === "#work") workAnchor.current?.scrollIntoView();
    measure();
    update();
    window.addEventListener("scroll", schedule, { passive: true });
    window.addEventListener("resize", measure);
    return () => {
      cancelAnimationFrame(frame);
      window.removeEventListener("scroll", schedule);
      window.removeEventListener("resize", measure);
    };
  }, [lastChannel, motion]);

  function goToOffset(offset: number, mode: "smooth" | "tour" = "smooth") {
    if (!track.current || !stage.current) return;
    const start = window.scrollY + track.current.getBoundingClientRect().top;
    const target = Math.ceil(start + stage.current.clientHeight * offset);
    cancelAnimationFrame(tourFrame.current);
    if (mode !== "tour" || !scene.current) {
      window.scrollTo({ top: target, behavior: mode === "tour" ? "smooth" : mode });
      return;
    }
    const from = window.scrollY;
    const started = performance.now();
    function animate(now: number) {
      const p = Math.min(1, (now - started) / tourDuration);
      const eased = p < 0.5 ? 4 * p ** 3 : 1 - (-2 * p + 2) ** 3 / 2;
      window.scrollTo(0, from + (target - from) * eased);
      if (p < 1) tourFrame.current = requestAnimationFrame(animate);
    }
    tourFrame.current = requestAnimationFrame(animate);
  }

  function goToChannel(index: number) {
    goToOffset(flightDistance + channelDistance * index);
  }

  function openAbout() {
    cancelAnimationFrame(tourFrame.current);
    setMenuOpen(false);
    setProjectIndex(null);
    scene.current?.inspect(null);
    window.history.pushState({ ...window.history.state, portfolioAbout: true }, "", "#about");
    setAboutOpen(true);
  }

  function followAbout(event: MouseEvent<HTMLAnchorElement>) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    restoreFocus.current = event.currentTarget;
    openAbout();
  }

  function tuneIn(event: MouseEvent<HTMLAnchorElement>) {
    if (!motion || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    event.preventDefault();
    goToOffset(flightDistance, "tour");
  }

  function openProject(index: number, trigger?: HTMLElement) {
    if (index < 0 || index >= channels.length) return;
    restoreFocus.current = trigger ?? menuButton.current;
    scene.current?.inspect(index);
    setProjectIndex(index);
  }

  function closeOverlay() {
    if (aboutOpen && isAboutHash(window.location.hash)) {
      if (window.history.state?.portfolioAbout) window.history.back();
      else window.history.replaceState(window.history.state, "", window.location.pathname + window.location.search);
    }
    setAboutOpen(false);
    setMenuOpen(false);
    setProjectIndex(null);
    scene.current?.inspect(null);
  }

  function closeMenu() {
    setMenuOpen(false);
    if (projectIndex !== null) requestAnimationFrame(() => tvMenuButton.current?.focus({ preventScroll: true }));
  }

  function navigateMenu(event: MouseEvent<HTMLAnchorElement>, href: string, tune: boolean) {
    if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    if (href === "#about") {
      event.preventDefault();
      openAbout();
      return;
    }
    closeOverlay();
    if (!href.startsWith("#")) return;
    event.preventDefault();
    requestAnimationFrame(() => requestAnimationFrame(() => {
      if (tune && motion) {
        goToOffset(flightDistance, view.phase === "home" ? "tour" : "smooth");
      } else {
        window.history.replaceState(window.history.state, "", href);
        document.getElementById(href.slice(1))?.scrollIntoView();
      }
    }));
  }

  function onCanvasPointerUp(event: PointerEvent<HTMLCanvasElement>) {
    const start = pointerDown.current;
    pointerDown.current = null;
    if (!start) return;
    const dx = event.clientX - start.x;
    const dy = event.clientY - start.y;
    if (event.pointerType === "touch" && view.phase === "row" && Math.abs(dx) > 42 && Math.abs(dx) > Math.abs(dy)) {
      goToChannel(Math.min(lastChannel, Math.max(0, view.index - Math.sign(dx))));
      return;
    }
    if (Math.hypot(dx, dy) > 10) return;
    const index = scene.current?.pick(event.clientX, event.clientY) ?? -1;
    openProject(index);
  }

  function onCanvasMove(event: PointerEvent<HTMLCanvasElement>) {
    if (event.pointerType !== "mouse") return;
    const index = scene.current?.pick(event.clientX, event.clientY) ?? -1;
    scene.current?.highlight(view.phase === "home" ? index : -1, true);
    const rect = event.currentTarget.getBoundingClientRect();
    if (hoverLabel.current) {
      const x = Math.min(event.clientX - rect.left + 18, rect.width - 205);
      const y = Math.min(event.clientY - rect.top + 20, rect.height - 75);
      hoverLabel.current.style.transform = `translate(${x}px, ${y}px)`;
    }
    setHover(index);
  }

  const status = motionPreference === false ? "fallback" : render;
  const selected = channels[view.index];
  const hovered = view.phase === "home" ? channels[hover] : undefined;
  const project = projectIndex === null ? null : channels[projectIndex];
  const booting = status === "loading" || status === "switching";
  const [givenName, ...familyName] = name.split(" ");

  return (
    <section
      className={styles.track}
      id="home"
      data-motion={motion}
      data-booting={booting}
      ref={track}
      aria-label="Interactive portfolio"
      style={{ "--work-stop": flightDistance, "--last-channel-stop": lastChannelStop } as CSSProperties}
    >
      {booting && <CrtBoot name={name} progress={bootProgress} leaving={status === "switching"} />}
      <noscript><style dangerouslySetInnerHTML={{ __html: `
        .${styles.track}[data-booting="true"] > .${crt.boot} { display: none; }
        .${styles.track}[data-booting="true"] > :is(.${styles.roomTrack}, .${styles.frame}, .${styles.nav}) { visibility: visible; }
        .${styles.track}[data-booting="true"] .${styles.still} { display: grid; }
        .${styles.page}:has(.${styles.track}[data-booting="true"]) .${styles.skip} { visibility: visible; }
      ` }} /></noscript>
      <div className={styles.frame} aria-hidden="true">
        <i className={styles.frameCorner} />
        <i className={styles.frameCorner} />
        <i className={styles.frameCorner} />
        <i className={styles.frameCorner} />
        <span className={styles.frameName}>{name}</span>
        <span className={styles.frameStatus}>
          {view.phase === "home" ? "Portfolio" : view.phase === "flight" ? "The work" : `CH ${channelNumber(view.index)}`}
        </span>
      </div>
      <nav className={styles.nav} aria-label="Portfolio navigation">
        <a href="#home" aria-label={`${name} home`}><Code aria-hidden="true" /></a>
        <button
          ref={menuButton}
          type="button"
          aria-haspopup="dialog"
          aria-expanded={menuOpen}
          onClick={(event) => {
            restoreFocus.current = event.currentTarget;
            setMenuOpen(true);
          }}
        >
          Menu <Menu aria-hidden="true" />
        </button>
        <a href={contactHref}>Contact</a>
      </nav>
      <div className={styles.roomTrack}>
        {motion && <div id="work" ref={workAnchor} className={styles.workAnchor} aria-hidden="true" />}
        <div ref={stage} className={styles.stage} data-render={status} data-phase={view.phase}>
          <div id={motion ? undefined : "work"} className={styles.still} aria-hidden={(motion && status !== "fallback") || view.phase !== "home"}>
            {channels.map((channel, index) => (
              <a
                className={styles.tv}
                key={channel.key}
                href={channel.href}
                tabIndex={(motion && status !== "fallback") || view.phase !== "home" ? -1 : undefined}
                aria-label={`Channel ${channelNumber(index)} · ${channel.name}`}
                onClick={(event) => {
                  if (event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
                  event.preventDefault();
                  openProject(index, event.currentTarget);
                }}
              >
                <Image fill unoptimized src={channel.texture} alt="" sizes="(max-width: 700px) 34vw, 18vw" />
                <span>{motion ? name : channel.name}</span>
              </a>
            ))}
          </div>
          {view.phase === "row" && status === "fallback" && selected && (
            <button className={`${styles.tv} ${styles.stillChannel}`} type="button" onClick={(event) => openProject(view.index, event.currentTarget)}>
              <Image fill unoptimized src={selected.texture} alt={`Preview of ${selected.name}`} sizes="(max-width: 700px) 70vw, 35vw" />
              <span>{name}</span>
            </button>
          )}
          <canvas
            className={styles.canvas}
            ref={canvas}
            aria-hidden="true"
            style={{ cursor: hover >= 0 ? "pointer" : undefined }}
            onPointerDown={(event) => { pointerDown.current = { x: event.clientX, y: event.clientY }; }}
            onPointerCancel={() => { pointerDown.current = null; }}
            onPointerUp={onCanvasPointerUp}
            onPointerMove={onCanvasMove}
            onPointerLeave={() => { scene.current?.highlight(-1, false); setHover(-1); }}
          />

          <div className={styles.hero} ref={hero} aria-hidden={view.phase !== "home"}>
            <h1>{givenName} <br />{familyName.join(" ")}.</h1>
            <p className={styles.intro}>Frontend developer. Interactive websites and frontend experiences.</p>
            <div className={styles.heroActions}>
              <a href="/resume#about" aria-haspopup="dialog" tabIndex={view.phase === "home" ? undefined : -1} className={styles.button} onClick={followAbout}>About me</a>
              <a href="#work" tabIndex={view.phase === "home" ? undefined : -1} className={styles.buttonOutline} onClick={tuneIn}>See the work</a>
            </div>
          </div>

          <div className={styles.tuning} ref={tuning} aria-hidden={view.phase !== "row"}>
            <div className={styles.channelTitle} aria-live={view.phase === "row" ? "polite" : "off"}>
              <span className={styles.counter}>CH {channelNumber(view.index)} / {channelNumber(lastChannel)}</span>
              <h2>{selected.name}</h2>
              <p>{selected.category}</p>
            </div>
            <div className={styles.channelActions}>
              <button className={`${styles.buttonOutline} ${styles.channelPrev}`} type="button" aria-label="Previous channel" disabled={view.index === 0 || view.phase !== "row"} onClick={() => goToChannel(view.index - 1)}><ArrowLeft size={17} aria-hidden="true" /><span>Previous</span></button>
              <button className={`${styles.buttonOutline} ${styles.siteButton}`} type="button" disabled={view.phase !== "row"} onClick={(event) => openProject(view.index, event.currentTarget)}>Open the site</button>
              <button className={`${styles.button} ${styles.channelNext} ${styles.channelPrompt}`} type="button" aria-label="Next channel" disabled={view.index === lastChannel || view.phase !== "row"} onClick={() => goToChannel(view.index + 1)}><span>Next</span><ArrowRight size={18} aria-hidden="true" /></button>
            </div>
          </div>

          <div ref={hoverLabel} className={styles.screenLabel} data-visible={Boolean(hovered)} aria-hidden="true">
            <b>{hovered?.name}</b><span>{hovered?.category}</span>
          </div>

          <div className={styles.ticker}>
            <span className={styles.tickerLocation}>{location}</span>
            {view.phase === "home" && (
              <a href="#work" className={styles.tickerScroll} onClick={tuneIn}>
                <ArrowDown size={13} aria-hidden="true" /> <span>Scroll to explore</span>
              </a>
            )}
            {view.phase === "flight" && <p className={styles.flightHint}>Keep scrolling</p>}
            <div className={styles.tickerSocial}>
              {socialItems.map((item) => (
                <a
                  key={item.name}
                  href={item.url}
                  target="_blank"
                  rel="noopener noreferrer"
                  className={styles.tickerSocialLink}
                  aria-label={item.name}
                >
                  <item.Icon className={styles.tickerSocialIcon} aria-hidden="true" />
                  <span className={styles.tickerSocialText}>{item.name}</span>
                </a>
              ))}
            </div>
          </div>
        </div>
      </div>
      <Dialog.Root open={aboutOpen || menuOpen || project !== null} onOpenChange={(open) => { if (!open) closeOverlay(); }}>
        <Dialog.Portal>
          <Dialog.Overlay className={aboutOpen ? profile.backdrop : crt.backdrop} />
          <Dialog.Content
            className={aboutOpen ? profile.dialog : crt.viewport}
            onOpenAutoFocus={(event) => { if (aboutOpen || menuOpen) event.preventDefault(); }}
            onEscapeKeyDown={(event) => {
              if (menuOpen && project) { event.preventDefault(); closeMenu(); }
            }}
            onCloseAutoFocus={(event) => {
              event.preventDefault();
              (restoreFocus.current ?? menuButton.current)?.focus({ preventScroll: true });
            }}
          >
            <Dialog.Title className="sr-only">{aboutOpen ? "About me" : menuOpen ? "Menu" : project?.name}</Dialog.Title>
            <Dialog.Description className="sr-only">{aboutOpen ? "Profile, résumé, and contact links." : menuOpen ? "Use the arrow keys or select an item." : "Project preview inside the television. Use Back to return to the room."}</Dialog.Description>
            {aboutOpen && (
              <>
                <Dialog.Close className={profile.close} aria-label="Close profile"><X size={20} aria-hidden="true" /></Dialog.Close>
                <div className={profile.scroll}>{about}</div>
              </>
            )}
            {project && projectIndex !== null && (
              <CrtProject key={project.key} project={project} index={projectIndex} name={name} menuOpen={menuOpen} openMenu={(trigger) => {
                tvMenuButton.current = trigger;
                setMenuOpen(true);
              }} />
            )}
            {menuOpen && <CrtMenu name={name} count={channels.length} active={project ? null : view.phase === "home" ? "Home" : "The work"} contactHref={contactHref} close={closeMenu} navigate={navigateMenu} />}
          </Dialog.Content>
        </Dialog.Portal>
      </Dialog.Root>
    </section>
  );
}
