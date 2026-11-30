import { enableMobileWorkReel } from "./work-reel-fallback.js";
const __vite__mapDeps = (i, m = __vite__mapDeps, d = (m.f || (m.f = ["animations/work-scene.js", "animations/runtime.js"]))) => i.map(i => d[i]);
import { t as e } from "./gpu.js";
import { t } from "./preload.js";
var n = [`scroll`, `wheel`, `touchstart`, `pointerdown`, `pointermove`, `keydown`], r = matchMedia(`(prefers-reduced-motion: reduce)`), i = (e, t, n) => Math.min(n, Math.max(t, e)), a = !1, o = new Set;
function s() { if (!a) {
    a = !0;
    for (let e of n)
        removeEventListener(e, s, !0);
    for (let e of o)
        e();
    o.clear();
} }
for (let e of n)
    addEventListener(e, s, { capture: !0, passive: !0 });
function c(e) { let t = e.querySelector(`[data-cg="probe"]`), n = document.createElement(`canvas`).getContext(`2d`, { willReadFrequently: !0 }); if (!t || !n)
    return; n.fillStyle = `#000`, n.fillStyle = getComputedStyle(t).color, n.fillRect(0, 0, 1, 1); let [r, i, a] = n.getImageData(0, 0, 1, 1).data; e.style.setProperty(`--glow`, (.2126 * r + .7152 * i + .0722 * a) / 255 < .45 ? `0.1` : `1`); }
function l(e) { let t = e.querySelector(`[data-cg="lead"]`), n = t?.querySelector(`.line--sweep`); if (!t || !n)
    return; let r = e => 1 - (1 - e) ** 3, a = e => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2, o = !1, s = !1, c = 0, l = (e, r) => { t.style.setProperty(`--rise`, e.toFixed(4)), n.style.setProperty(`--sx`, r.toFixed(1)); }, u = () => { cancelAnimationFrame(c), o = s = !1, n.style.setProperty(`--band`, (n.getBoundingClientRect().width * .95).toFixed(1)), l(0, 0); }, d = () => { if (o || s)
    return; o = !0; let e = n.getBoundingClientRect().width, t = e * .95, u = performance.now(); n.style.setProperty(`--band`, t.toFixed(1)); let d = n => { let f = n - u; l(r(i(f / 1100, 0, 1)), a(i((f - 180) / 1300, 0, 1)) * (e + t)), f < 1500 ? c = requestAnimationFrame(d) : (o = !1, s = !0, l(1, 99999)); }; c = requestAnimationFrame(d); }; e.setAttribute(`data-sweep`, ``), u(), new IntersectionObserver(([e]) => { e.isIntersecting ? d() : e.boundingClientRect.top > 0 && u(); }, { threshold: .6 }).observe(t); }
var u = class extends HTMLElement {
    started = !1;
    stop = null;
    connectedCallback() { let n = this.querySelector(`:scope > section.cg`), i = this.querySelector(`:scope > script[data-coil-data]`); if (this.started || !n || !i || (this.started = !0, c(n), r.matches))
        return;
        const phone = matchMedia("(max-width: 809.98px)");
        let gpu = phone.matches ? null : e().catch(() => false);
        const fallback = () => {
            n.setAttribute("data-static", "");
            if (!phone.matches) l(n);
        };
        const inRange = () => {
            const rect = n.getBoundingClientRect();
            return rect.bottom >= -innerHeight && rect.top <= 2 * innerHeight;
        };
        let loading = false;
        const start = async () => {
            if (loading || !a || r.matches || !inRange()) return;
            loading = true;
            this.stop?.();
            this.stop = enableMobileWorkReel(n, phone, r);
            try {
                // The real context can work on phones that the desktop-oriented probe rejects.
                if (!phone.matches && !(await (gpu ??= e().catch(() => false)))) {
                    if (this.isConnected) fallback();
                    return;
                }
                if (!this.isConnected || r.matches) return;
                const { start } = await t(async () => {
                    const { n: engine } = await import("./work-scene.js");
                    return engine;
                }, __vite__mapDeps([0, 1]));
                if (this.isConnected && !r.matches) {
                    const config = JSON.parse(i.textContent || "null");
                    const hasImageSources = Object.keys(config.sources ?? {}).length > 0;
                    await start(this, config, { images: hasImageSources });
                }
            } catch {
                if (this.isConnected) fallback();
            }
        };
        if (scrollY > 0) s();
        const observer = new IntersectionObserver(start, { rootMargin: "100% 0px" });
        observer.observe(n);
        r.addEventListener("change", start);
        o.add(start);
        this.stop = () => {
            observer.disconnect();
            r.removeEventListener("change", start);
            o.delete(start);
            this.stop = null;
        };
        start();
    }
    disconnectedCallback() { this.stop?.(); }
};
customElements.get(`coil-gallery`) || customElements.define(`coil-gallery`, u);
