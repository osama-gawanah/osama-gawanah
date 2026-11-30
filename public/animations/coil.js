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
        return; e(), scrollY > 0 && s(); let u = () => { let e = n.getBoundingClientRect(); return e.bottom >= -1 * innerHeight && e.top <= 2 * innerHeight; }, d = () => { a && !r.matches && u() && (this.stop?.(), e().then(e => { this.isConnected && (e ? t(async () => { let { start: e } = await import(`./work-scene.js`).then(e => e.n); return { start: e }; }, __vite__mapDeps([0, 1])).then(({ start: e }) => e(this, JSON.parse(i.textContent || `null`)), () => n.setAttribute(`data-static`, ``)) : (n.setAttribute(`data-static`, ``), l(n))); })); }, f = new IntersectionObserver(d, { rootMargin: `100% 0px` }); f.observe(n), r.addEventListener(`change`, d), o.add(d), this.stop = () => { f.disconnect(), r.removeEventListener(`change`, d), o.delete(d), this.stop = null; }; }
    disconnectedCallback() { this.stop?.(); }
};
customElements.get(`coil-gallery`) || customElements.define(`coil-gallery`, u);
