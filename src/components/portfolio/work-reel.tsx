"use client"

import * as React from "react"
import Image from "next/image"
import { featuredProjects, profile, projects } from "@/data/portfolio"
import { usePortfolioLocale } from "@/i18n/portfolio-locale"
import "./work-helix.css"

// Adapted from the HelixRibbonHero source supplied for this page.
const clamp01 = (v: number) => (v < 0 ? 0 : v > 1 ? 1 : v)
/** 0 before a, 1 after b, linear between. */
const seg = (p: number, a: number, b: number) => clamp01((p - a) / (b - a))
const easeInOut = (t: number) => (t < 0.5 ? 4 * t * t * t : 1 - Math.pow(-2 * t + 2, 3) / 2)
const easeOut = (t: number) => 1 - Math.pow(1 - t, 3)
const easeSine = (t: number) => 0.5 - 0.5 * Math.cos(Math.PI * t)

/** Scroll windows of the story, 0 to 1 over the pin. */
const PHASE = {
  bio: [0, 0.06],
  split: [0.08, 0.36],
  helix: [0.02, 0.62],
  grid: [0.53, 0.63],
  gridStagger: 0.026,
  gridScroll: [0.8, 1],
}

/** Cards per helix turn, and the turn's rise in card heights. */
const HELIX = { perTurn: 7, slices: 4, pitch: 1.34, tiltZ: -17, tiltX: -9 }

/** Headline lines slide apart: line one right, line two left, by this fraction of the width. */
function headline(p: number) {
  const t = easeInOut(seg(p, PHASE.split[0], PHASE.split[1]))
  return { l1: t, l2: -t, gone: t >= 1 }
}

/** Where the ribbon is: rise 0 = hidden below, 1 = gone above; spin in radians. */
function helix(p: number) {
  const t = seg(p, PHASE.helix[0], PHASE.helix[1])
  return { rise: easeSine(t) * 0.35 + t * 0.65, spin: -0.85 * Math.PI + t * 2.1 * Math.PI, t }
}

/** Landing progress of grid card i. */
function gridCard(p: number, i: number) {
  const a = PHASE.grid[0] + i * PHASE.gridStagger
  return easeOut(seg(p, a, a + (PHASE.grid[1] - PHASE.grid[0])))
}

function gridScroll(p: number) {
  return easeInOut(seg(p, PHASE.gridScroll[0], PHASE.gridScroll[1]))
}





const px = (v: number) => v.toFixed(2) + "px"

// The ribbon's lower end leaves the screen last, while the grid lands, so
// the grid's six sit at its upper end and are gone before their tiles arrive.
const ribbon = featuredProjects.slice(0, 12).reverse()
const landingProjects = featuredProjects.slice(0, 6)
const galleryProjects = [
  ...landingProjects,
  ...projects.filter((project) => !landingProjects.includes(project)),
]
const captionHeight = 24

export function WorkReel() {
  const { copy, direction, locale } = usePortfolioLocale()
  const greeting = copy.workHeroLine1
  const name = copy.workHeroLine2
  const rootRef = React.useRef(null as HTMLElement | null)
  const stageRef = React.useRef(null as HTMLDivElement | null)
  const viewRef = React.useRef(null as HTMLDivElement | null)
  const groupRef = React.useRef(null as HTMLDivElement | null)
  const screwRef = React.useRef(null as HTMLDivElement | null)
  const l1Ref = React.useRef(null as HTMLDivElement | null)
  const l2Ref = React.useRef(null as HTMLDivElement | null)
  const portRef = React.useRef(null as HTMLDivElement | null)
  const footRef = React.useRef(null as HTMLDivElement | null)
  const gridRef = React.useRef(null as HTMLUListElement | null)
  const [ready, setReady] = React.useState(false)
  const [reduced, setReduced] = React.useState(false)

  // Lay out once the faces are in (or after 2.5 s without them), so the
  // headline is measured once and its intro plays once.
  React.useEffect(() => {
    const motion = window.matchMedia("(prefers-reduced-motion: reduce)")
    const updateMotion = () => setReduced(motion.matches)
    updateMotion()
    motion.addEventListener("change", updateMotion)
    let live = true
    const go = () => live && setReady(true)
    const fonts = typeof document !== "undefined" ? document.fonts : undefined
    const t = window.setTimeout(go, 2500)
    if (fonts) {
      fonts.ready
        .catch(() => undefined)
        .then(go)
    } else go()
    return () => {
      live = false
      window.clearTimeout(t)
      motion.removeEventListener("change", updateMotion)
    }
  }, [])

  React.useEffect(() => {
    const root = rootRef.current
    const stage = stageRef.current
    const view = viewRef.current
    const group = groupRef.current
    const screw = screwRef.current
    const l1 = l1Ref.current
    const l2 = l2Ref.current
    const port = portRef.current
    const foot = footRef.current
    const grid = gridRef.current
    if (!ready || reduced || !root || !stage || !view || !group || !screw || !l1 || !l2 || !port || !foot || !grid) return
    const slices = Array.from(screw.children) as HTMLDivElement[]
    const cards = Array.from(grid.querySelectorAll("a"))
    const setCardInteractive = (card: HTMLAnchorElement, interactive: boolean) => {
      const tabIndex = interactive ? 0 : -1
      if (card.tabIndex === tabIndex) return
      card.tabIndex = tabIndex
      card.setAttribute("aria-hidden", String(!interactive))
    }
    const n = ribbon.length
    const S = HELIX.slices

    // ---- layout, redone on resize and when the fonts land ----
    const L = {
      W: 0, H: 0, R: 0, cw: 0, ch: 0, pitch: 0, dTheta: 0, persp: 0, zHead: 0,
      cols: 3, slot: [] as { x: number; y: number }[], tw: 0, th: 0,
      landingHeight: 0, pinTravel: 0, travel: 0, top: 0, bottom: 0,
    }
    const layout = () => {
      const W = stage.clientWidth
      const H = stage.clientHeight
      if (!W || !H) return
      L.W = W
      L.H = H
      const mobile = W < 720
      const footStyle = getComputedStyle(foot)
      const g = parseFloat(footStyle.paddingInlineStart) || 24
      // The footer canvas overlaps the gallery by half its height.
      L.bottom = Math.max(parseFloat(footStyle.bottom) || 0, W < 810 ? 88 : 146)

      // helix
      const U = Math.max(Math.min(W, H * 1.6), H * 0.62)
      L.cw = U * 0.4
      L.ch = L.cw / 1.5
      L.dTheta = (Math.PI * 2) / HELIX.perTurn
      L.R = L.cw / L.dTheta
      L.pitch = L.ch * HELIX.pitch
      L.persp = U * 1.05
      view.style.perspective = px(L.persp)
      const sw = 2 * L.R * Math.sin(L.dTheta / S / 2)
      const dy = (L.pitch * (L.dTheta / S)) / (Math.PI * 2)
      const skew = (Math.atan2(dy, sw) * 180) / Math.PI
      // two faces per slice, both readable: the back one is turned round and
      // shows the mirror segment, so the ribbon never shows reversed text
      for (let k = 0; k < slices.length; k++) {
        const back = k % 2
        const i = Math.floor(k / (2 * S))
        const j = Math.floor(k / 2) % S
        const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S)
        const y = -(L.pitch * a) / (Math.PI * 2)
        const el = slices[k]
        // 1px of overlap each side hides the anti-aliasing hairline at every seam
        el.style.width = px(sw + 2)
        el.style.height = px(L.ch)
        el.style.backgroundSize = px(sw * S) + " " + px(L.ch)
        el.style.backgroundPosition = px(1 - (back ? S - 1 - j : j) * sw) + " 0px"
        el.style.transform =
          "rotateY(" + ((a * 180) / Math.PI).toFixed(3) + "deg) translate3d(" + px(-sw / 2 - 1) + "," + px(y - L.ch / 2 + dy / 2) + "," + px(L.R) + ") skewY(" + (-skew).toFixed(3) + "deg)" + (back ? " translateX(" + px(sw + 2) + ") rotateY(180deg)" : "")
      }

      // headline: measured at 100px, then fitted. It sits a little behind the
      // ribbon's front so the near cards pass in front of it; its layout is
      // enlarged by exactly what the perspective takes away, so it renders 1:1.
      L.zHead = -L.R * 0.45
      const s = L.persp / (L.persp - L.zHead)
      l1.style.fontSize = "100px"
      l2.style.fontSize = "100px"
      const w1 = l1.offsetWidth
      const w2 = l2.offsetWidth
      // Measure the local font and position the portrait on the first line.
      const portraitRatio = 0.64
      const gap = 0.14
      const width = Math.max(w1 / 100 + gap + portraitRatio, w2 / 100)
      const font = Math.min((mobile ? 0.88 : 0.76) * W / width, H * 0.22)
      const row = w1 * font / 100
      const portraitWidth = portraitRatio * font
      const rowStart = -(row + gap * font + portraitWidth) / 2
      const titleY = -font * 1.24
      const place = (element: HTMLElement, x: number, y: number) => {
        element.style.fontSize = px(font / s)
        element.dataset.x = String(x / s)
        element.dataset.y = String(y / s)
      }
      const rtl = direction === "rtl"
      place(l1, rowStart + (rtl ? portraitWidth + gap * font : 0), titleY)
      place(l2, -w2 * font / 200, titleY + font * 1.13)
      place(port, rowStart + (rtl ? 0 : row + gap * font), titleY + font * 0.07)
      port.style.width = px(portraitWidth / s)
      port.style.height = px(font * 0.88 / s)

      // grid
      const cols = mobile ? 2 : 3
      const gx = mobile ? 12 : Math.round(g * 0.9)
      const gy = mobile ? 22 : Math.round(g * 1.2)
      const gridWidth = Math.min(W - 2 * g, 1260)
      const gridStart = (W - gridWidth) / 2
      L.cols = cols
      L.tw = (gridWidth - (cols - 1) * gx) / cols
      L.th = L.tw / 1.5
      const rowStep = L.th + captionHeight + gy
      const rows = Math.ceil(cards.length / cols)
      const landingRows = Math.ceil(landingProjects.length / cols)
      // After the landing sequence, the remaining rows move one pixel per scrolled pixel.
      const extraTravel = (rows - landingRows) * rowStep
      L.landingHeight = landingRows * rowStep - gy
      root.style.setProperty("--hrh-extra-travel", px(extraTravel))
      L.travel = root.offsetHeight - H
      L.pinTravel = L.travel - extraTravel
      L.top = mobile ? 78 : 104
      L.slot = cards.map((_, i) => ({ x: gridStart + (rtl ? cols - 1 - (i % cols) : i % cols) * (L.tw + gx), y: Math.floor(i / cols) * rowStep }))
      cards.forEach((c) => {
        const img = c.firstElementChild as HTMLElement
        img.style.width = px(L.tw)
        img.style.height = px(L.th)
        c.style.width = px(L.tw)
      })
      cur = target()
      draw(true)
    }

    // ---- per frame ----
    let cur = 0
    
    const shade = new Float32Array(slices.length).fill(-1)
    const draw = (force?: boolean) => {
      const { W, H } = L
      if (!W) return
      const p = clamp01(cur / L.pinTravel)

      // headline + chrome
      const hd = headline(p)
      root.toggleAttribute("data-showing-projects", hd.gone)
      const shift = W * 0.95
      const z = L.zHead
      const s = L.persp / (L.persp - z)
      const setHead = (el: HTMLElement, dx: number) => {
        const x = Number(el.dataset.x) + dx / s
        const y = Number(el.dataset.y)
        el.style.transform = "translate3d(" + px(x) + "," + px(y) + "," + px(z) + ")"
        el.style.opacity = hd.gone ? "0" : "1"
      }
      setHead(l1, hd.l1 * shift)
      setHead(port, hd.l1 * shift)
      setHead(l2, hd.l2 * shift)
      const bioT = seg(p, PHASE.bio[0], PHASE.bio[1])
      foot.style.opacity = String(1 - bioT)
      foot.style.transform = "translateY(" + px(bioT * 40) + ")"

      // helix
      const hx = helix(p)
      if (hx.t <= 0 || hx.t >= 1) {
        group.style.visibility = "hidden"
      } else {
        group.style.visibility = "visible"
        const span = (L.pitch * ((n - 1) * L.dTheta)) / (Math.PI * 2)
        const reach = H / 2 + span / 2 + L.ch * 1.6
        const rise = reach - hx.rise * 2 * reach
        const phi = hx.spin
        const screwY = -(L.pitch * phi) / (Math.PI * 2)
        const centre = -(span / 2) + screwY
        group.style.transform =
          "translate3d(" + px(-W * 0.04) + "," + px(rise - centre) + "," + px(-L.R) + ") rotateZ(" + HELIX.tiltZ + "deg) rotateX(" + HELIX.tiltX + "deg)"
        screw.style.transform = "rotateY(" + ((phi * 180) / Math.PI).toFixed(3) + "deg) translateY(" + px(screwY) + ")"
        for (let k = 0; k < slices.length; k++) {
          const i = Math.floor(k / (2 * S))
          const j = Math.floor(k / 2) % S
          const a = i * L.dTheta + (j + 0.5) * (L.dTheta / S) + phi
          const c = k % 2 ? -Math.cos(a) : Math.cos(a)
          if (c < -0.05) continue
          const b = 0.66 + 0.34 * Math.max(0, c)
          if (force || Math.abs(b - shade[k]) > 0.015) {
            shade[k] = b
            slices[k].style.filter = "brightness(" + b.toFixed(3) + ")"
          }
        }
      }

      // grid
      const scrollY = gridScroll(p)
      const avail = H - L.top - L.bottom
      const landY = Math.min(H * 0.4, Math.max(16, H - L.th - captionHeight - 16))
      const endY = L.landingHeight <= avail ? L.top + (avail - L.landingHeight) / 2 : H - L.bottom - L.landingHeight
      const baseY = landY + (endY - landY) * scrollY - Math.max(0, cur - L.pinTravel)
      for (let i = 0; i < cards.length; i++) {
        const el = cards[i]
        const slot = L.slot[i]
        const t = gridCard(p, Math.min(i, landingProjects.length - 1))
        if (t <= 0) {
          setCardInteractive(el, false)
          el.style.opacity = "0"
          continue
        }
        const img = el.firstElementChild as HTMLElement
        const cap = el.lastElementChild as HTMLElement
        // from the top edge, where the ribbon left, larger and tipped back
        const k = 1 - t
        const grow = 1 + 0.4 * k
        const w = L.tw * grow
        const h = L.th * grow
        // each card arrives from its own side, so none crosses a landed one:
        // the first row from the left, the top and the right, later rows from below
        const row = Math.floor(i / L.cols)
        const col = i % L.cols
        const sx = slot.x - (w - L.tw) / 2
        const sy = baseY + slot.y
        let fromX = sx
        let fromY = sy
        if (row > 0) fromY = H + h * 0.1
        else if (col === 0) fromX = -w * 1.05
        else if (col === L.cols - 1) fromX = W + w * 0.05
        else fromY = -h * 1.05
        const x = sx + (fromX - sx) * k
        const y = sy + (fromY - sy) * k
        setCardInteractive(el, t === 1 && y + h / 2 > 0 && y + h / 2 < H)
        img.style.width = px(w)
        img.style.height = px(h)
        el.style.width = px(w)
        el.style.opacity = String(Math.min(1, t * 3))
        img.style.filter = k > 0.01 ? "blur(" + (k * 7).toFixed(2) + "px)" : ""
        el.style.transform = "translate(" + px(x) + "," + px(y) + ") perspective(" + px(L.persp) + ") rotateX(" + (k * 16).toFixed(2) + "deg)"
        cap.style.opacity = String(seg(t, 0.8, 1))
      }
    }

    // Draw only while scrolling or catching up to the current scroll position.
    const target = () => {
      return Math.max(0, Math.min(L.travel, -root.getBoundingClientRect().top))
    }
    let raf = 0
    let last = 0
    const tick = (now: number) => {
      raf = 0
      const dt = last ? Math.min(64, now - last) : 16
      const goal = target()
      cur += (goal - cur) * (1 - Math.exp(-dt / 110))
      const settled = Math.abs(goal - cur) < 0.3
      if (settled) cur = goal
      draw()
      last = settled ? 0 : now
      if (!settled) raf = requestAnimationFrame(tick)
    }
    const onScroll = () => {
      if (raf) return
      const bounds = root.getBoundingClientRect()
      if (bounds.bottom >= 0 && bounds.top <= innerHeight) raf = requestAnimationFrame(tick)
    }
    const resize = new ResizeObserver(layout)
    resize.observe(stage)
    window.addEventListener("scroll", onScroll, { passive: true })
    root.setAttribute("data-ready", "true")
    layout()
    if (window.location.hash === "#work-projects") root.querySelector("#work-projects")?.scrollIntoView()
    return () => {
      cancelAnimationFrame(raf)
      resize.disconnect()
      window.removeEventListener("scroll", onScroll)
      root.removeAttribute("data-ready")
      root.removeAttribute("data-showing-projects")
      root.style.removeProperty("--hrh-extra-travel")
      group.style.visibility = "hidden"
      for (const element of [l1, l2, port, foot]) element.removeAttribute("style")
      cards.forEach((card) => {
        card.removeAttribute("style")
        card.removeAttribute("tabindex")
        card.removeAttribute("aria-hidden")
        card.firstElementChild?.removeAttribute("style")
        card.lastElementChild?.removeAttribute("style")
      })
    }
  }, [ready, reduced, greeting, name, direction])

  const letters = (text: string, delay0: number) =>
    (locale === "ar" ? [text] : Array.from(text)).map((c, i) => (
      <span key={i} className="hrh-ch" style={{ animationDelay: delay0 + i * 0.045 + "s" }}>
        {c === " " ? <span style={{ display: "inline-block", width: "0.12em" }} /> : c}
      </span>
    ))
  return (
    <section
      ref={rootRef}
      className="hrh-root"
      aria-labelledby="work-title"
      data-footer-edge-source=""
    >
      <span id="work-projects" className="hrh-project-anchor" aria-hidden="true" />
      <div ref={stageRef} className="hrh-stage">
        <div className="hrh-intro">
          <div ref={viewRef} className="hrh-view">
            <div className="hrh-scene">
              <h1 id="work-title" ref={l1Ref} className="hrh-line" aria-label={greeting + " " + name}>
                {letters(greeting, 0.08)}
              </h1>
              <div ref={portRef} className="hrh-port">
                <Image src={profile.portrait} alt="" fill unoptimized priority sizes="180px" draggable={false} />
              </div>
              <div ref={l2Ref} className="hrh-line hrh-line-accent" aria-hidden="true">
                {letters(name, 0.3)}
              </div>
              <div ref={groupRef} className="hrh-group" aria-hidden="true" style={{ visibility: "hidden" }}>
                <div ref={screwRef} className="hrh-screw">
                  {ribbon.flatMap((pr, i) =>
                    Array.from({ length: HELIX.slices * 2 }, (_, j) => (
                      <div key={i + "-" + j} className="hrh-slice" style={{ backgroundImage: "url(" + JSON.stringify(pr.image) + ")" }} />
                    )),
                  )}
                </div>
              </div>
            </div>
          </div>
          <div ref={footRef} className="hrh-intro-note">
            <p className="hrh-bio hrh-fade">{copy.workIntro}</p>
          </div>
        </div>

        <ul ref={gridRef} className="hrh-grid" role="list" aria-label={copy.workBrowse}>
          {galleryProjects.map((pr) => (
            <li key={pr.image}>
              <a className="hrh-card" href={pr.href}
                target={pr.previewOnly ? undefined : "_blank"}
                rel={pr.previewOnly ? undefined : "noopener noreferrer"}>
                <div className="hrh-card-img">
                  <Image src={pr.image} alt="" fill unoptimized sizes="(max-width: 719px) 50vw, 420px" draggable={false} />
                </div>
                <div className="hrh-cap">
                  <bdi>{pr.title}</bdi>
                  {pr.previewOnly ? <span>{copy.projectPreview}</span> : <span aria-hidden="true">↗</span>}
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

