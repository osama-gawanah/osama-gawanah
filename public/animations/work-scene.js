import { sceneText } from "./scene-locale.js";
import { n as e } from "./runtime.js";
var t = { desktop: { min: 1200, query: `(min-width: 1200px)` }, tablet: { min: 810, max: 1199.98, query: `(min-width: 810px) and (max-width: 1199.98px)` }, phone: { max: 809.98, query: `(max-width: 809.98px)` } }, n = [640, 828, 1080, 1280, 1668, 2048], r = ``;
function i(e, t, n) { let i = new URLSearchParams; return i.append(`href`, e.href), i.append(`w`, String(Math.round(t))), i.append(`h`, String(Math.round(t * e.height / e.width))), i.append(`f`, n), `${r}?${i}`; }
function a(e, t) { let r = [...n.filter(e => e < t), t]; return r.find(t => t >= e) ?? r[r.length - 1]; }
var o = 1080;
function s(e, t, n) { return a(Math.min(o, Math.ceil(e * t)), n); }
function c(e, t) { return a(e, t); }
var l = `data:image/avif;base64,AAAAHGZ0eXBhdmlmAAAAAG1pZjFhdmlmbWlhZgAAAXBtZXRhAAAAAAAAACFoZGxyAAAAAAAAAABwaWN0AAAAAAAAAAAAAAAAAAAAADRpbG9jAAAAAERAAAIAAQAAAAABlAABAAAAAAAAACEAAgAAAAABtQABAAAAAAAAABQAAAA4aWluZgAAAAAAAgAAABVpbmZlAgAAAAABAABhdjAxAAAAABVpbmZlAgAAAAACAABhdjAxAAAAAA5waXRtAAAAAAABAAAAr2lwcnAAAACKaXBjbwAAAAxhdjFDgSACAAAAABRpc3BlAAAAAAAAAAEAAAABAAAAEHBpeGkAAAAAAwgICAAAAAxhdjFDgQAcAAAAAA5waXhpAAAAAAEIAAAAOGF1eEMAAAAAdXJuOm1wZWc6bXBlZ0I6Y2ljcDpzeXN0ZW1zOmF1eGlsaWFyeTphbHBoYQAAAAAdaXBtYQAAAAAAAAACAAEDgQIDAAIEhAIFhgAAABppcmVmAAAAAAAAAA5hdXhsAAIAAQABAAAAPW1kYXQSAAoHOAAGkBDQaTIUGUJjBMAANAAAkEDJGjvd82xdD5ISAAoEGAAGFTIKGAAAAQACIRusgA==`, u = null;
function d() { if (!u) {
    let e = new Image;
    e.src = l, u = e.decode().then(() => e.naturalWidth === 1 ? `avif` : `webp`, () => `webp`);
} return u; }
function f(e, t, n = () => window.devicePixelRatio || 1) { let r = t => Object.prototype.hasOwnProperty.call(e, t) ? e[t] : null; return { texture(e, a) { let o = r(e); return o ? i(o, s(a, n(), o.width), t) : null; }, sized(e, n) { let a = r(e); return a ? i(a, c(n, a.width), t) : null; } }; }
var p = (e, t, n) => { let r = Math.min(1, Math.max(0, (n - e) / (t - e))); return r * r * (3 - 2 * r); };
function m(e, t) { let n = ``, r = !1, i = () => { r = !1; let i = e.querySelector(`:scope > section.cg`); if (!i)
    return; let { cardStep: a = 1, coilIn: o = 1 } = t().scroll ?? {}, s = i.querySelector(`:scope > .cg__frame`)?.clientHeight || innerHeight, c = p(-.3, -.05, -Math.max(0, o) + -i.getBoundingClientRect().top / Math.max(1, s) / Math.max(.05, a)).toFixed(2); c !== n && (n = c, i.style.setProperty(`--cg-lead-out`, c)); }, a = () => { r || (r = !0, requestAnimationFrame(i)); }; addEventListener(`scroll`, a, { passive: !0 }), addEventListener(`resize`, a), i(); }
var h = e({ DEFAULT_PROJECTS: () => O, DEFAULT_QUOTE: () => g, DEFAULT_QUOTE_BLUE: () => v, DEFAULT_QUOTE_PHOTO: () => y, DEFAULT_QUOTE_ROLE: () => _, PATCHES: () => P, STYLES: () => N, buildSettings: () => k, coilRange: () => A, createCoil: () => j }), g = "I am a skilled Frontend Developer with 4+ years of experience in web development. My expertise lies in crafting user-friendly and visually appealing interfaces using HTML, CSS, JavaScript, React, Next.js, and more. With a keen eye for design and a strong understanding of user experience principles, I am proficient in translating UI/UX designs into responsive and interactive web applications. I am passionate about staying updated with the latest trends and technologies in frontend development to deliver cutting-edge solutions.", _ = `Frontend Developer`, v = `#1228e0`, y = `/images/osama-portrait.png`, b = { cardAspect: 2.38 / 1.5771, corner: .04, print: .33, printTall: .69, standUp: 1.05, ribbon: 1.5, centreBend: 1, spread: 1, round: 1, turn: .73, rise: .42, gap: .06, bleed: .5, sink: 0, fade: 1, wash: 1, blur: 5, profile: .1, cardStep: .5, coilIn: 2.6, outro: 1.4, smooth: .1, sheetWidth: .86, sheetTall: .4, sheen: .66, sharpness: 40, fresnel: .5, shutter: .4, taps: 5, film: 1, centreHz: 9.5, edgeHz: 3.6, centreZeta: .7, edgeZeta: .75, give: .16, lean: .2, twist: .13, settle: 13, tension: 1.25, quality: 1, maxDpr: 2, idleFps: 30 }, x = { cardAspect: 1.5090989791389258, corner: .05, print: .36, printTall: .725, standUp: 1.05, ribbon: 1.04, centreBend: .06, spread: 1, round: 1, turn: .69, rise: .31, gap: -.125, bleed: .39, sink: 0, fade: 1, wash: 1, blur: 5, profile: .1, cardStep: .5, coilIn: 2.6, outro: 1.4, smooth: .1, sheetWidth: .86, sheetTall: .4, sheen: .66, sharpness: 40, fresnel: .5, shutter: .85, taps: 7, film: 1, centreHz: 5.5, edgeHz: 1.9, centreZeta: .38, edgeZeta: .32, give: .2, lean: .36, twist: .26, settle: 10, tension: 2.2, quality: 1, maxDpr: 2, idleFps: 30 }, S = { tuned: x, original: b }, C = x, w = { cardAspect: [.5, 2.4], corner: [0, .3], print: [.12, .9], printTall: [.2, .95], standUp: [.2, 3], ribbon: [0, 1.6], centreBend: [0, 1], spread: [.2, 1], round: [.05, 2], turn: [.1, 1.4], rise: [0, 2], gap: [-1, .4], bleed: [0, 3], sink: [0, 5], fade: [.3, 4], wash: [0, 1], blur: [0, 5], profile: [0, .6], cardStep: [.15, 1.5], coilIn: [0, 6], outro: [.4, 3], smooth: [.02, 1], sheetWidth: [.3, 1.2], sheetTall: [.15, 1], sheen: [0, 1.2], sharpness: [2, 120], fresnel: [0, .6], shutter: [0, 1.5], taps: [1, 9], film: [0, 1], centreHz: [.5, 20], edgeHz: [.2, 12], centreZeta: [.05, 1], edgeZeta: [.05, 1], give: [0, .5], lean: [0, .5], twist: [0, .4], settle: [1, 40], tension: [0, 3], quality: [.4, 2], maxDpr: [1, 3], idleFps: [6, 60] }, T = { original: 2.38 / 1.5771, "16:10": 1.6, "16:9": 16 / 9, "4:3": 4 / 3, square: 1, "4:5": .8 }, E = 16, D = .62, O = [{ title: `Project 1`, image: { src: `/images/osama-portrait.png`, alt: `` } }, { title: `Project 2`, image: { src: `/images/osama-portrait.png`, alt: `` } }, { title: `Project 3`, image: { src: `/images/osama-portrait.png`, alt: `` } }];
function k(e, t, n, r, i, a, o, s, c) { let l = S[o], u = { ...l || C }; l && (s = [], c = void 0), t && (n = void 0, r = void 0, i = ``); let d = n && n.src || ``, f = r && r.src || ``; for (let e of s)
    if (e)
        for (let t of Object.keys(e)) {
            let n = e[t];
            t === `shape` && typeof n == `string` && n in T && (u.cardAspect = T[n]), t in w && typeof n == `number` && Number.isFinite(n) && (u[t] = Math.min(w[t][1], Math.max(w[t][0], n)));
        } let p = e => !c || c[e] !== !1; return { params: u, options: { rtl: a !== `ltr`, sheet: !!(t || d || f), hideLead: p(`hideLead`), hideWrap: p(`hideWrap`), motionBlur: p(`motionBlur`), springs: p(`springs`), float: p(`float`) }, projects: (e || []).slice(0, E).map((e, t) => ({ src: e && e.image && e.image.src || ``, srcSet: e && e.image && e.image.srcSet || ``, alt: e && e.image && e.image.alt || ``, title: e && e.title || `Project ` + (t + 1), link: e && e.link || `` })), last: d ? { src: d, srcSet: n && n.srcSet || ``, contain: !0 } : f ? { src: f, srcSet: r && r.srcSet || ``, contain: !1 } : null, portrait: f, flyTo: (i || ``).replace(/^#/, ``).trim(), testimonial: t }; }
function A(e, t, n) { return { from: -Math.max(0, e.coilIn), to: n ? t - 1 + Math.max(.2, e.outro) : t + Math.max(0, e.outro), step: Math.max(.05, e.cardStep) }; }
function j(e, t, n, r = null) {
    let i = t.params, a = { w: 2.38, h: 1.5771, segX: 48, segY: 24 }, o = a.w / a.h, s = (a.segX + 1) * (a.segY + 1), c = { fov: 65.7, z: 8.1, near: .1, far: 40 }, l = Math.tan(c.fov * Math.PI / 360), u = .28, d = .042, f = .042, p = .5, m = { reference: 5, attack: 7, release: 2.2, swell: .11 }, h = 1024, g = Math.round(h / o), _ = (e, t, n) => e < t ? t : e > n ? n : e, v = (e, t, n) => e + (t - e) * n, y = (e, t, n) => { let r = _((n - e) / Math.max(t - e, 1e-4), 0, 1); return r * r * (3 - 2 * r); }, b = (e, t, n, r) => v(e, t, 1 - Math.exp(-n * r)), x = e => Math.atan2(Math.sin(e), Math.cos(e)), S = (e, t, n, r) => e + x(t - e) * (1 - Math.exp(-n * r));
    function C(t) { o = _(t, .5, 2.4), a.h = a.w / o, g = Math.round(h / o), e.style.setProperty(`--card-aspect`, o.toFixed(4)); }
    let w = (e, t, n) => Math.atan2(n * Math.sin(e), Math.max(1e-4, t) * Math.cos(e)), T = (e, t, n) => { let r = Math.cos(e), i = Math.sin(e), o = t.radius, s = t.depth, c = (o * o * r * r + s * s * i * i) ** 1.5 / Math.max(1e-4, o * s), l = y(0, 1, Math.abs(e) / t.turn); return _(a.w / 2 * n * t.ribbon / c * v(t.centre, 1, l), .001, .42); };
    function E(e, t) { let n = e * t.turn, r = w(n, t.radius, t.depth), i = y(0, t.profile, Math.cos(r)), a = Math.cos(n) * t.depth - u, o = _(y(t.near, t.far, c.z - a) ** +t.fade, 0, 1); return { z: a, veil: o, alpha: i * (1 - o) }; }
    function O(e, t, n, r) { let o = e * n.turn, s = n.size, p = w(o, n.radius, n.depth), m = T(o, n, s), h = a.w / 2 / m, g = Math.sin(o) * n.radius, v = Math.cos(o) * n.depth - u, y = e * t, b = Math.sign(p || 1) * Math.max(0, Math.abs(p) + (r ? n.twist : -n.twist)), x = Math.cos(b), S = Math.sin(b), C = 1 / l, E = C * n.aspect, D = _(i.corner, 0, .5) * a.h, O = r ? Math.max(.02, a.h / 2 * s * Math.cos(d) - D * s - n.give - f) : a.h / 2 * s * Math.cos(n.tilt) + a.w / 2 * s * Math.sin(n.tilt) + f + n.give * .35, k = r ? Math.max(.05, 1 - D / (a.w / 2)) : 1, A = Math.PI / 2 - Math.abs(b), j = Math.min(m * k, b >= 0 ? A : m * k), M = Math.max(-m * k, b <= 0 ? -A : -m * k), N = Math.min(M, j - .001), P = Math.max(j, N + .001), F = [], I = [], L = []; for (let e = 0; e < 9; e++) {
        let t = N + (P - N) * e / 8, n = Math.sin(t) * h, r = (Math.cos(t) - 1) * h, i = g + s * (n * x + r * S), a = v + s * (-n * S + r * x), o = Math.max(.05, c.z - a);
        F.push(C * i / o), I.push(E * (y - O) / o), L.push(E * (y + O) / o);
    } return { xs: F, lo: I, hi: L, l: F[0], r: F[8] }; }
    function k(e, t, n) { let r = e.length - 1; if (n <= e[0])
        return t[0]; if (n >= e[r])
        return t[r]; for (let i = 1; i <= r; i++)
        if (n <= e[i]) {
            let r = e[i] - e[i - 1], a = r > 1e-9 ? (n - e[i - 1]) / r : 0;
            return t[i - 1] + (t[i] - t[i - 1]) * a;
        } return t[r]; }
    function j(e, t, n, r) { let i = (t.l - e.r) / n, a = Math.max(e.l, t.l), o = Math.min(e.r, t.r), s = 1 / 0; if (o > a)
        for (let n = 0; n <= 14; n++) {
            let i = a + (o - a) * n / 14;
            s = Math.min(s, (k(t.xs, t.lo, i) - k(e.xs, e.hi, i)) / r);
        }
    else {
        let n = (e.r + t.l) / 2;
        s = (k(t.xs, t.lo, n) - k(e.xs, e.hi, n)) / r;
    } return Math.max(i, s); }
    function M(e, t, n, r) { let i = E(e, t), a = O(e, n, t, !1); return i.alpha * (1 - i.veil) * _((a.r - a.l) / r, 0, 1); }
    function N(e, t) { let n = O(0, t, e, !1), r = Math.max(1e-4, n.r - n.l), i = Math.max(1e-4, n.hi[0] - n.lo[0]), a = 1 / 0; for (let n = 1; n <= 3; n++)
        for (let o = -e.reach; o <= e.reach - n + 1e-6; o += .05) {
            let s = M(o, e, t, r), l = M(o + n, e, t, r);
            if (Math.min(s, l) < .06)
                continue;
            let u = E(o, e), d = E(o + n, e), f = u.z >= d.z, p = f ? u : d, m = f ? d : u, h = f ? l : s;
            c.z - m.z >= (c.z - p.z) * 1.05 && (1 - p.alpha) * h <= .02 || (a = Math.min(a, j(O(o, t, e, !1), O(o + n, t, e, !1), r, i)));
        } return a === 1 / 0 ? 1 : a; }
    function P(e, t) { if (e.gap <= -.999 || N(e, t) >= e.gap)
        return t; let n = t, r = t; for (let i = t; i <= 12.001 && (r = i, !(N(e, i) >= e.gap)); i += .05)
        n = i; for (let t = 0; t < 14; t++) {
        let t = (n + r) / 2;
        N(e, t) >= e.gap ? r = t : n = t;
    } return r; }
    let F = ``, I = null;
    function L(e) { let t = [e, a.h, i.corner, i.print, i.printTall, i.standUp, i.spread, i.round, i.turn, i.rise, i.gap, i.ribbon, i.centreBend, i.profile, i.sink, i.fade, i.bleed, i.give, i.lean, i.twist].map(e => (+e).toFixed(4)).join(`|`); if (t === F && I)
        return I; let n = Math.max(.2, i.standUp), r = v(_(i.printTall, .05, .98), _(i.print, .05, .98), y(n - .55, n, e)), o = _(i.round, .05, 2), s = _(i.spread, .2, 1), f = _(i.bleed, 0, 3), p = e => Math.max(1, c.z + u - e) * l, m = 2, h = 1, g = .9, b = 2; for (let e = 0; e < 24; e++)
        h = p(m), g = r * 2 * h / a.w, b = Math.max(.05, h * (1 + f) - a.w / 2 * g) * s, m = v(m, o * b, .55); let x = Math.max(.05, i.turn), S = c.z - (m - u), C = Math.max(S + .4, c.z + u + a.w / 2 * g * Math.max(.2, i.sink)), w = { aspect: e, share: r, size: g, radius: b, depth: m, turn: x, near: S, far: C, halfFrame: h, ribbon: Math.max(0, i.ribbon), centre: _(i.centreBend, 0, 1), gap: Math.max(-1, i.gap), reach: Math.PI / 2 / x, profile: Math.max(.02, i.profile), fade: Math.max(.05, i.fade), tilt: d + Math.abs(_(i.lean, 0, .5)), twist: Math.abs(_(i.twist, 0, .4)), give: Math.max(.005, i.give) * a.h * g }; w.minPitch = Math.max(0, i.rise) * a.h * g, w.pitch = P(w, w.minPitch); let T = O(0, w.pitch, w, !0), E = -1, D = 1; for (let e = 0; e < T.xs.length; e++)
        E = Math.max(E, T.lo[e]), D = Math.min(D, T.hi[e]); return w.cover = [Math.max(0, (T.r - T.l) / 2), Math.max(0, (D - E) / 2)], F = t, I = w, w; }
    function ee(e, t, n) { let r = Math.cos(n.rx), i = Math.sin(n.rx), a = Math.cos(n.ry), o = Math.sin(n.ry), s = Math.cos(n.rz), c = Math.sin(n.rz), l = n.scale; e[t] = l * a * s, e[t + 1] = l * (r * c + i * o * s), e[t + 2] = l * (i * c - r * o * s), e[t + 3] = 0, e[t + 4] = -l * a * c, e[t + 5] = l * (r * s - i * o * c), e[t + 6] = l * (i * s + r * o * c), e[t + 7] = 0, e[t + 8] = l * o, e[t + 9] = -l * i * a, e[t + 10] = l * r * a, e[t + 11] = 0, e[t + 12] = n.x, e[t + 13] = n.y, e[t + 14] = n.z, e[t + 15] = 1; }
    class R {
        constructor(e, t) { this.count = e, this.withSheet = t, this.progress = 0, this.spin = 0, this.lens = 1, this.visible = 0, this.hideSheet = !1, this.cards = Array.from({ length: e }, (e, t) => ({ index: t, x: 0, y: 0, z: 0, rx: 0, ry: 0, rz: 0, scale: 1, opacity: 0, curve: .3, matte: 0 })), this.data = new Float32Array(e * 36), this.order = new Int32Array(e); }
        update(e, n, r, a, o) { let s = r > 0 && !a ? (e - this.progress) / r : 0; this.progress = e; let c = Math.max(0, i.tension), l = +!!t.options.float, h = t.options.rtl ? -1 : 1, g = _(s / m.reference, -1, 1), C = Math.abs(g) > Math.abs(this.spin) ? m.attack : m.release; this.spin = a ? 0 : b(this.spin, g, C, r); let E = this.count - 1, D = e - E, O = Math.max(.2, i.outro), k = this.withSheet ? _(-D / p, 0, 1) : 1, A = this.withSheet ? y(-.5, 0, D) : 0, j = this.withSheet ? y(0, O * .5, D) : 0, M = L(o); this.lens = 1; let N = Math.abs(this.spin) * c * k, P = this.spin * _(i.lean, 0, .5) * c * k, F = this.spin * _(i.twist, 0, .4) * c * k, I = M.radius * (1 + N * m.swell), ee = Math.max(1, i.settle), R = v(a ? 1 : 1 - Math.exp(-ee * r), 1, A); for (let i of this.cards) {
            let o = this.withSheet && i.index === E, s = e - i.index, c = s;
            if (o && s > -.5) {
                let e = _((s + p) / p, 0, 1);
                c = s > 0 ? 0 : -.5 * (1 - e) * (1 - e) * (1 + e);
            }
            let m = o ? j : 0, g = c * M.turn, b = w(g, I, M.depth), C = Math.sin(n * .48 + i.index * 1.37) * f * l * (1 - m), D = h * Math.sin(g) * I * (1 - m), O = c * M.pitch + C, k = v(Math.cos(g) * M.depth - u, M.depth - u, m), N = c * -.01 + C * .05, L = h * (b * (1 - m) - F), te = h * (Math.sin(c * .68) * d * (1 - m) + P), z = y(0, M.profile, Math.cos(b));
            if (t.options.hideWrap && (z *= 1 - y(M.reach + .5, M.reach + 1, Math.abs(c))), o && this.hideSheet && (z = 0), i.x = v(i.x, D, R), i.y = v(i.y, O, R), i.z = v(i.z, k, R), i.rx = v(i.rx, N, R), a)
                i.ry = L;
            else {
                let e = S(i.ry, L, ee, r);
                i.ry = e + x(L - e) * A;
            }
            i.rz = v(i.rz, te, R), i.scale = v(i.scale, M.size, R), i.opacity = v(i.opacity, z, R), i.matte = m, i.curve = T(g, M, i.scale) * (1 - m);
        } return this.pack(a), M; }
        pack(e) { let { cards: t, data: n, order: r } = this, i = 0; for (let a of t) {
            let t = a.index * 36;
            e ? ee(n, t + 16, a) : n.copyWithin(t + 16, t, t + 16), ee(n, t, a), n[t + 32] = a.opacity, n[t + 33] = this.withSheet && a.index === this.count - 1 ? -1 : a.index, n[t + 34] = a.curve, n[t + 35] = a.matte, a.opacity > .002 && (r[i++] = a.index);
        } for (let e = 1; e < i; e++) {
            let n = r[e], i = t[n].z, a = e - 1;
            for (; a >= 0 && t[r[a]].z > i;)
                r[a + 1] = r[a], a--;
            r[a + 1] = n;
        } this.visible = i; }
    }
    function te(e, t, n) { let r = n / l, i = 1 / (c.near - c.far); return e.fill(0), e[0] = r, e[5] = r * t, e[10] = (c.far + c.near) * i, e[11] = -1, e[14] = (-(c.far + c.near) * c.z + 2 * c.far * c.near) * i, e[15] = c.z, e; }
    let z = e => e.toFixed(5), ne = e => `#version 300 es
precision highp float;
precision highp int;
const int SEG_X = ${a.segX};
const int SEG_Y = ${a.segY};
const int STRIDE = ${a.segX + 1};
const int CARDS = ${e};
const float HALF_W = ${z(a.w / 2)};
const float HALF_H = ${z(a.h / 2)};
const float PLANE_ASPECT = ${z(o)};
uniform highp sampler2D uCards;
uniform vec4 uClock; // time, -, motion, film

vec4 cardTexel(int card, int i) { return texelFetch(uCards, ivec2(i, card), 0); }
mat4 cardModel(int card) { return mat4(cardTexel(card, 0), cardTexel(card, 1), cardTexel(card, 2), cardTexel(card, 3)); }
mat4 cardPrevious(int card) { return mat4(cardTexel(card, 4), cardTexel(card, 5), cardTexel(card, 6), cardTexel(card, 7)); }
vec4 cardShade(int card) { return cardTexel(card, 8); } // opacity, layer, bend, matte

vec2 gridUv(int vertex) {
  int column = vertex % STRIDE;
  int row = vertex / STRIDE;
  return vec2(float(column) / float(SEG_X), 1.0 - float(row) / float(SEG_Y));
}
// Wrap the flat card around a circle, keeping arc length (x stays the arc coordinate).
vec3 bentPosition(vec2 uv, float bend, float matte) {
  vec3 p = vec3(HALF_W * (2.0 * uv.x - 1.0), HALF_H * (2.0 * uv.y - 1.0), 0.0);
  float b = max(bend, 0.001);
  float angle = (p.x / HALF_W) * b;
  float radius = HALF_W / b;
  p.x = sin(angle) * radius;
  p.z += (cos(angle) - 1.0) * radius;
  p.z += sin(uv.y * 4.0 + uClock.x * 0.72) * 0.006 * uClock.z * (1.0 - matte); // faint idle ripple
  return p;
}
vec3 bentNormal(vec2 uv, float bend) {
  float angle = (2.0 * uv.x - 1.0) * max(bend, 0.001);
  return vec3(sin(angle), 0.0, cos(angle));
}
// 0 at the card's centre → 1 at its corners: edges are looser springs.
float slack(vec2 uv) {
  vec2 c = (uv - 0.5) * vec2(PLANE_ASPECT, 1.0);
  return clamp(length(c) / (0.5 * length(vec2(PLANE_ASPECT, 1.0))), 0.0, 1.0);
}
`, re = e => ne(e) + `
uniform highp sampler2D uPosition;
uniform highp sampler2D uVelocity;
uniform vec4 uStep;   // dt, reset, max offset
uniform vec4 uSpring; // centre Hz, edge Hz, centre damping, edge damping
layout(location = 0) out vec4 outPosition;
layout(location = 1) out vec4 outVelocity;
void main() {
  ivec2 at = ivec2(gl_FragCoord.xy);
  vec2 uv = gridUv(at.x);
  vec4 shade = cardShade(at.y);
  vec3 rest = (cardModel(at.y) * vec4(bentPosition(uv, shade.z, shade.w), 1.0)).xyz;
  if (uStep.y > 0.5 || uClock.w < 0.001) { outPosition = vec4(rest, 0.0); outVelocity = vec4(0.0); return; }
  vec3 offset = texelFetch(uPosition, at, 0).xyz - rest;
  vec3 velocity = texelFetch(uVelocity, at, 0).xyz;
  float loose = slack(uv);
  float omega = 6.2831853 * mix(uSpring.x, uSpring.y, loose);
  float zeta = mix(uSpring.z, uSpring.w, loose);
  float damped = omega * sqrt(max(1.0 - zeta * zeta, 1e-4));
  float dt = uStep.x;
  float decay = exp(-zeta * omega * dt);
  float c = cos(damped * dt), s = sin(damped * dt);
  vec3 A = offset;
  vec3 B = (velocity + zeta * omega * offset) / damped;
  vec3 next = decay * (A * c + B * s);
  vec3 nextVelocity = decay * (-zeta * omega * (A * c + B * s) + damped * (B * c - A * s));
  float reach = length(next);
  if (reach > uStep.z) next *= uStep.z / max(reach, 1e-6);
  outPosition = vec4(rest + next, 0.0);
  outVelocity = vec4(nextVelocity, 0.0);
}`, ie = e => ne(e) + `
uniform mat4 uViewProj;
uniform highp sampler2D uFilm;
uniform int uOrder[CARDS];
uniform vec4 uCamera; // 0, 0, camera z, shutter
out vec2 vUv;
out vec3 vNormal;
out vec3 vWorld;
out float vOpacity;
out float vLayer;
out float vMatte;
out vec2 vBlur;
void main() {
  int card = uOrder[gl_InstanceID];
  vec2 uv = gridUv(gl_VertexID);
  vec4 shade = cardShade(card);
  float matte = shade.w;
  mat4 model = cardModel(card);
  vec3 local = bentPosition(uv, shade.z, matte);
  vec3 rest = (model * vec4(local, 1.0)).xyz;
  vec3 world = rest;
  if (uClock.w > 0.0) {
    vec3 simulated = texelFetch(uFilm, ivec2(gl_VertexID, card), 0).xyz;
    world = mix(rest, simulated, uClock.w * (1.0 - matte));
  }
  // Travel since last frame, in the card's own frame → motion-blur direction in UV space.
  vec3 previous = (cardPrevious(card) * vec4(local, 1.0)).xyz;
  mat3 basis = mat3(model[0].xyz, model[1].xyz, model[2].xyz);
  float scale = length(model[0].xyz);
  vec3 travel = (transpose(basis) * (world - previous)) / max(scale * scale, 1e-6);
  gl_Position = uViewProj * vec4(world, 1.0);
  vUv = uv;
  vNormal = basis * bentNormal(uv, shade.z);
  vWorld = world;
  vOpacity = shade.x;
  vLayer = shade.y;
  vMatte = matte;
  vBlur = vec2(travel.x / (HALF_W * 2.0), -travel.y / (HALF_H * 2.0)) * uCamera.w * (1.0 - matte);
}`, B = e => `#version 300 es
precision highp float;
uniform mediump sampler2DArray uAtlas;
uniform mediump sampler2D uSlot;
uniform vec4 uCamera; // 0, 0, camera z, shutter
uniform vec4 uLight;  // sheen, sharpness, fresnel, corner radius
uniform vec4 uHaze;   // rgb, depth blur (mip levels)
uniform vec4 uMist;   // near, far, fade curve, wash
uniform vec3 uLightDir; // mirrored in x for right-to-left
in vec2 vUv;
in vec3 vNormal;
in vec3 vWorld;
in float vOpacity;
in float vLayer;
in float vMatte;
in vec2 vBlur;
out vec4 fragColor;
const int TAPS = ${e};
const float PLANE_ASPECT = ${z(o)};
float roundedDistance(vec2 uv, float radius, float aspect) {
  vec2 halfSize = vec2(0.5 * aspect, 0.5);
  vec2 q = abs((uv - 0.5) * vec2(aspect, 1.0)) - (halfSize - radius);
  return length(max(q, vec2(0.0))) + min(max(q.x, q.y), 0.0) - radius;
}
void main() {
  bool onSheet = vLayer < -0.5;
  vec2 base = vec2(vUv.x, 1.0 - vUv.y);
  vec2 size = onSheet ? vec2(textureSize(uSlot, 0)) : vec2(textureSize(uAtlas, 0).xy);
  vec2 dx = dFdx(base) * size, dy = dFdy(base) * size;
  float footprint = max(0.5 * log2(max(dot(dx, dx), dot(dy, dy))), 0.0);

  if (!gl_FrontFacing) discard;
  float deep = smoothstep(uMist.x, uMist.y, uCamera.z - vWorld.z);
  float veil = clamp(pow(deep, max(uMist.z, 0.05)), 0.0, 1.0);
  float corner = min(uLight.w, 0.499 * min(PLANE_ASPECT, 1.0));
  float coverage = 1.0 - smoothstep(-0.004, 0.006, roundedDistance(vUv, corner, PLANE_ASPECT));
  if (coverage * vOpacity < 0.008) discard;

  float level = footprint + uHaze.w * veil;            // depth of field: blur by mip bias
  vec2 tap = vBlur / float(TAPS);
  vec4 colour = vec4(0.0);
  for (int i = 0; i < TAPS; i++) {                     // motion blur along the card's travel
    vec2 at = clamp(base + tap * (float(i) - float(TAPS - 1) * 0.5), vec2(0.0), vec2(1.0));
    colour += onSheet ? textureLod(uSlot, at, level) : textureLod(uAtlas, vec3(at, vLayer), level);
  }
  vec4 texel = colour / float(TAPS);
  if (onSheet && texel.a > 0.0) texel.rgb /= texel.a;

  vec3 n = normalize(vNormal);
  vec3 v = normalize(uCamera.xyz - vWorld);
  vec3 h = normalize(normalize(uLightDir) + v);
  float specular = pow(max(dot(n, h), 0.0), max(uLight.y, 1.0)) * uLight.x * (1.0 - vMatte);
  float rim = pow(1.0 - clamp(dot(n, v), 0.0, 1.0), 4.0) * uLight.z * (1.0 - vMatte);
  float alpha = texel.a * coverage * vOpacity * (1.0 - veil);
  if (alpha < 0.008) discard;
  vec3 lit = mix(texel.rgb + specular + rim, uHaze.rgb, veil * uMist.w);
  fragColor = vec4(lit * alpha, alpha);   // premultiplied
}`;
    function ae(e, t) {
        let n = _(Math.round(i.taps), 1, 9), r = (t, n) => { let r = e.createShader(t); return e.shaderSource(r, n), e.compileShader(r), e.getShaderParameter(r, e.COMPILE_STATUS) ? r : (console.error(`[coil] shader:`, e.getShaderInfoLog(r)), e.deleteShader(r), null); }, o = (t, n, i) => { let a = r(e.VERTEX_SHADER, t), o = r(e.FRAGMENT_SHADER, n); if (!a || !o)
            return null; let s = e.createProgram(); if (e.attachShader(s, a), e.attachShader(s, o), e.linkProgram(s), e.deleteShader(a), e.deleteShader(o), !e.getProgramParameter(s, e.LINK_STATUS))
            return console.error(`[coil] link:`, e.getProgramInfoLog(s)), null; let c = {}; for (let t of i)
            c[t] = e.getUniformLocation(s, t); return { p: s, u: c }; }, l = (t, n) => { let r = e.createTexture(); return e.bindTexture(e.TEXTURE_2D, r), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA32F, t, n, 0, e.RGBA, e.FLOAT, null), r; }, u = (t, n, r = e.TEXTURE_2D) => { e.activeTexture(e.TEXTURE0 + t), e.bindTexture(r, n); }, d = e.getExtension(`EXT_texture_filter_anisotropic`), f = t => { e.texParameteri(t, e.TEXTURE_MIN_FILTER, e.LINEAR_MIPMAP_LINEAR), e.texParameteri(t, e.TEXTURE_MAG_FILTER, e.LINEAR), e.texParameteri(t, e.TEXTURE_WRAP_S, e.CLAMP_TO_EDGE), e.texParameteri(t, e.TEXTURE_WRAP_T, e.CLAMP_TO_EDGE), d && e.texParameterf(t, d.TEXTURE_MAX_ANISOTROPY_EXT, Math.min(4, e.getParameter(d.MAX_TEXTURE_MAX_ANISOTROPY_EXT))); }, p = a.segX + 1, m = new Uint16Array(a.segX * a.segY * 6);
        for (let e = 0, t = 0; e < a.segY; e++)
            for (let n = 0; n < a.segX; n++) {
                let r = n + p * e, i = r + p;
                m[t++] = r, m[t++] = i, m[t++] = r + 1, m[t++] = r + 1, m[t++] = i, m[t++] = i + 1;
            }
        let h = e.createVertexArray();
        e.bindVertexArray(h);
        let g = e.createBuffer();
        e.bindBuffer(e.ELEMENT_ARRAY_BUFFER, g), e.bufferData(e.ELEMENT_ARRAY_BUFFER, m, e.STATIC_DRAW), e.bindVertexArray(null);
        let v = l(9, t), y = e.createTexture();
        e.bindTexture(e.TEXTURE_2D, y), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MIN_FILTER, e.NEAREST), e.texParameteri(e.TEXTURE_2D, e.TEXTURE_MAG_FILTER, e.NEAREST), e.texImage2D(e.TEXTURE_2D, 0, e.RGBA8, 1, 1, 0, e.RGBA, e.UNSIGNED_BYTE, new Uint8Array(4));
        let b = !!e.getExtension(`EXT_color_buffer_float`), x = null, S = null, C = [], w = 0, T = !1;
        b && (x = o(`#version 300 es
void main() {
  vec2 p = vec2(float((gl_VertexID << 1) & 2), float(gl_VertexID & 2));
  gl_Position = vec4(p * 2.0 - 1.0, 0.0, 1.0);
}`, re(t), [`uCards`, `uPosition`, `uVelocity`, `uClock`, `uStep`, `uSpring`]), x ? (S = e.createFramebuffer(), C = [0, 1].map(() => ({ position: l(s, t), velocity: l(s, t) })), e.bindFramebuffer(e.FRAMEBUFFER, S), e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, C[0].position, 0), e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT1, e.TEXTURE_2D, C[0].velocity, 0), b = e.checkFramebufferStatus(e.FRAMEBUFFER) === e.FRAMEBUFFER_COMPLETE, e.bindFramebuffer(e.FRAMEBUFFER, null)) : b = !1);
        let E = null, D = () => { let r = o(ie(t), B(n), [`uViewProj`, `uCards`, `uFilm`, `uAtlas`, `uSlot`, `uClock`, `uCamera`, `uOrder`, `uLight`, `uHaze`, `uMist`, `uLightDir`]); return r ? (E && e.deleteProgram(E.p), E = r, !0) : !1; };
        if (!D())
            return null;
        let O = null, k = y, A = 0;
        return { get film() { return b; }, setTaps(e) { e = _(Math.round(e), 1, 9), e !== n && (n = e, D()); }, setImages(t) { let n = t[0].width, r = t[0].height; O && e.deleteTexture(O), O = e.createTexture(), e.bindTexture(e.TEXTURE_2D_ARRAY, O), e.pixelStorei(e.UNPACK_FLIP_Y_WEBGL, !1), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), e.texStorage3D(e.TEXTURE_2D_ARRAY, Math.floor(Math.log2(Math.max(n, r))) + 1, e.RGBA8, n, r, t.length), t.forEach((t, i) => e.texSubImage3D(e.TEXTURE_2D_ARRAY, 0, 0, 0, i, n, r, 1, e.RGBA, e.UNSIGNED_BYTE, t)), e.generateMipmap(e.TEXTURE_2D_ARRAY), f(e.TEXTURE_2D_ARRAY), A = t.length; }, setSheet(t) { k !== y && e.deleteTexture(k), k = e.createTexture(), e.bindTexture(e.TEXTURE_2D, k), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !0), e.texStorage2D(e.TEXTURE_2D, Math.floor(Math.log2(Math.max(t.width, t.height))) + 1, e.RGBA8, t.width, t.height), e.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, e.RGBA, e.UNSIGNED_BYTE, t), e.pixelStorei(e.UNPACK_PREMULTIPLY_ALPHA_WEBGL, !1), e.generateMipmap(e.TEXTURE_2D), f(e.TEXTURE_2D); }, draw(n) { if (!A)
                return !1; u(0, v), e.texSubImage2D(e.TEXTURE_2D, 0, 0, 0, 9, t, e.RGBA, e.FLOAT, n.cards), e.bindVertexArray(h); let r = b && n.film > 0; if (r) {
                let r = C[w], i = C[w ^ 1];
                e.bindFramebuffer(e.FRAMEBUFFER, S), e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT0, e.TEXTURE_2D, i.position, 0), e.framebufferTexture2D(e.FRAMEBUFFER, e.COLOR_ATTACHMENT1, e.TEXTURE_2D, i.velocity, 0), e.drawBuffers([e.COLOR_ATTACHMENT0, e.COLOR_ATTACHMENT1]), e.viewport(0, 0, s, t), e.disable(e.BLEND), e.disable(e.CULL_FACE), e.useProgram(x.p), u(4, r.position), u(5, r.velocity), e.uniform1i(x.u.uCards, 0), e.uniform1i(x.u.uPosition, 4), e.uniform1i(x.u.uVelocity, 5), e.uniform4f(x.u.uClock, n.time, 0, n.motion, n.film), e.uniform4f(x.u.uStep, _(n.dt, 1 / 240, 1 / 20), n.reset || !T ? 1 : 0, n.give, 0), e.uniform4f(x.u.uSpring, n.centreHz, n.edgeHz, n.centreZeta, n.edgeZeta), e.drawArrays(e.TRIANGLES, 0, 3), w ^= 1, e.bindFramebuffer(e.FRAMEBUFFER, null);
            } if (T = r, e.viewport(0, 0, n.width, n.height), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT), !n.visible)
                return e.bindVertexArray(null), !0; e.useProgram(E.p), u(1, r ? C[w].position : y), u(2, O, e.TEXTURE_2D_ARRAY), u(3, k); let i = E.u; return e.uniform1i(i.uCards, 0), e.uniform1i(i.uFilm, 1), e.uniform1i(i.uAtlas, 2), e.uniform1i(i.uSlot, 3), e.uniformMatrix4fv(i.uViewProj, !1, n.viewProj), e.uniform4f(i.uClock, n.time, 0, n.motion, r ? n.film : 0), e.uniform4f(i.uCamera, 0, 0, c.z, n.shutter), e.uniform4f(i.uLight, n.sheen, n.sharpness, n.fresnel, n.corner), e.uniform4f(i.uHaze, n.haze[0], n.haze[1], n.haze[2], n.blur), e.uniform4f(i.uMist, n.near, n.far, n.fade, n.wash), e.uniform3f(i.uLightDir, -.42 * n.side, .55, .72), e.uniform1iv(i.uOrder, n.order), e.enable(e.BLEND), e.blendFuncSeparate(e.ONE, e.ONE_MINUS_SRC_ALPHA, e.ONE, e.ONE_MINUS_SRC_ALPHA), e.enable(e.CULL_FACE), e.drawElementsInstanced(e.TRIANGLES, m.length, e.UNSIGNED_SHORT, 0, n.visible), e.bindVertexArray(null), !0; }, dispose() { E && e.deleteProgram(E.p), x && e.deleteProgram(x.p), S && e.deleteFramebuffer(S); for (let t of C)
                e.deleteTexture(t.position), e.deleteTexture(t.velocity); O && e.deleteTexture(O), k !== y && e.deleteTexture(k), e.deleteTexture(v), e.deleteTexture(y), e.deleteBuffer(g), e.deleteVertexArray(h), A = 0; } };
    }
    let oe = (e, t) => Object.assign(document.createElement(`canvas`), { width: e, height: t });
    function se(e, t, n) { let r = Math.min(1, 2048 / Math.max(t, n)), i = oe(Math.max(1, Math.round(t * r)), Math.max(1, Math.round(n * r))); return i.getContext(`2d`).drawImage(e, 0, 0, i.width, i.height), i; }
    async function ce(e) { let t = new Image; return t.crossOrigin = `anonymous`, t.src = e, await t.decode(), se(t, t.naturalWidth || 1024, t.naturalHeight || 679); }
    let le = 0, ue = [], de = () => L(V.clientWidth / Math.max(1, V.clientHeight || innerHeight)).share * V.clientWidth, fe = e => t.projects.map(t => t.src ? r && r.texture(t.src, e) || t.src : null);
    async function pe() { let e = de(), t = e * (window.devicePixelRatio || 1); if (!r || t <= le)
        return; le = t; let n = fe(e), i = n.map((e, t) => e && e !== ue[t] ? t : -1).filter(e => e >= 0); if (!i.length)
        return; ue = n; let a = await Promise.all(i.map(e => ce(n[e]).catch(() => null))); !Se && K && W && (i.forEach((e, t) => { a[t] && ue[e] === n[e] && (Ce[e] = a[t]); }), ft(), W.setImages(we)); }
    let me = t => e.querySelector(`[data-cg="` + t + `"]`), he = e, V = me(`frame`), H = me(`lead`), ge = me(`poster`), _e = me(`probe`), ve = me(`gl`);
    H.querySelector(`.line--rise`);
    let ye = H.querySelector(`.line--sweep`), be = matchMedia(`(prefers-reduced-motion: reduce)`), U = null, xe = null, W = null, G = null, K = !1, Se = !1, Ce = [], we = [], q = null, J = 1, Y = 1, Te = 0, Ee = 1, De = 6.5, Oe = 2, ke = 1, Ae = !0, je = !1, Me = !0, Ne = 0, Pe = 0, X = NaN, Fe = NaN, Ie = ``, Le = !1, Re = 0, ze = 0, Be = ``, Ve = [.78, .78, .78], He = -1, Ue = ``, We = !1, Ge = ``, Ke = new Float32Array(16), qe = [], Je = null, Ye = null, Xe = null, Ze = null, Qe = null, $e = { l: 0, t: 0, r: 0, b: 0, radius: 0 }, Z = null, Q = null, et = null, tt = null, nt = 0, rt = 0, it = ``, at = !1, ot = !1, st = () => A(i, G ? G.count : t.projects.length + +!!t.options.sheet, G ? G.withSheet : t.options.sheet), ct = oe(1, 1).getContext(`2d`, { willReadFrequently: !0 });
    function lt() { let t = getComputedStyle(_e).color; if (t === Be || !ct)
        return; Be = t, ct.clearRect(0, 0, 1, 1), ct.fillStyle = `#000`, ct.fillStyle = t, ct.fillRect(0, 0, 1, 1); let n = ct.getImageData(0, 0, 1, 1).data; Ve = [n[0] / 255, n[1] / 255, n[2] / 255]; let r = .2126 * Ve[0] + .7152 * Ve[1] + .0722 * Ve[2] < .45; e.style.setProperty(`--glow`, r ? `0.1` : `1`), Me = !0, St(); }
    function ut() { let e = H.cloneNode(!0); e.removeAttribute(`data-cg`), Object.assign(e.style, { position: `absolute`, visibility: `hidden`, opacity: `1`, fontSize: `100px`, left: `-9999px`, top: `0` }), V.appendChild(e); let t = Array.from(e.children).filter(e => !e.hidden); Oe = Math.max(1, t.length), ke = _(e.getBoundingClientRect().height / (100 * Oe), .8, 2.6), De = Math.max(.5, ...t.map(e => (e.style.display = `inline-block`, e.getBoundingClientRect().width / 100))), e.remove(); }
    function dt(e) { let t = e.cover[0] * J * .92, n = e.cover[1] * Y * .92, r = _(J * .042, 60, 64), i = Math.max(14, Math.min(r, t / Math.max(1, De), n / (Oe * ke))); H.style.setProperty(`--lead-size`, `${i.toFixed(2)}px`); }
    function ft() { we = Ce.map(e => { let t = oe(h, g), n = t.getContext(`2d`); if (!e)
        return n.fillStyle = `rgba(128,128,128,0.35)`, n.fillRect(0, 0, h, g), t; let r = Math.max(h / e.width, g / e.height); return n.imageSmoothingQuality = `high`, n.drawImage(e, (h - e.width * r) / 2, 0, e.width * r, e.height * r), t; }); }
    function pt(e, t, n) { let r = ``, i = 1 / 0; for (let e of (t || ``).split(`,`)) {
        let t = e.trim().match(/^(\S+)\s+(\d+)w$/);
        t && +t[2] >= n && +t[2] < i && (r = t[1], i = +t[2]);
    } return r || gt(e, n); }
    let mt = [512, 1024, 2048, 4096], ht = () => false;
    function gt(e, t) { let n = mt.find(e => e >= t); return r && r.sized(e, t) || (ht(e) && n ? `${e}?scale-down-to=${n}` : e); }
    let $ = null, _t = e => /[؀-ۿ]/.test(e);
    function vt(e) { let t = e.split(/\s+/).filter(Boolean), n = t.findIndex(e => /[.!?؟]["'”’)]*$/.test(e)); return t.map((e, t) => ({ text: e, lead: n < 0 || t <= n })); }
    function yt(e, t, n) { let r = [], i = []; for (let a of t) {
        let t = i.concat(a);
        i.length && e.measureText(t.map(e => e.text).join(` `)).width > n ? (r.push(i), i = [a]) : i = t;
    } return i.length && r.push(i), r; }
    function bt(e, t, n) { let r = e => { let t = e.replace(`#`, ``), n = t.length === 3 ? t.split(``).map(e => e + e).join(``) : t.slice(0, 6); return [0, 2, 4].map(e => parseInt(n.slice(e, e + 2), 16) || 0); }, i = r(e), a = r(t); return `#` + i.map((e, t) => Math.round(e + (a[t] - e) * n).toString(16).padStart(2, `0`)).join(``); }
    function xt() { let e = t.testimonial, n = 2048, r = Math.round(n / o), i = oe(n, r), a = i.getContext(`2d`), s = getComputedStyle(_e), c = getComputedStyle(me(`caption`)), l = c.fontFamily, u = c.fontWeight || `500`, d = getComputedStyle(H).fontFamily, f = _t(e.quote), p = Math.round(r * .085), m = (e, t = 0) => f ? n - e - t : e, h = /^#[0-9a-f]{3,8}$/i.test(e.blue) ? e.blue : `#1228e0`, g = Math.round(r * .12), _ = Math.round(r * .035), v = r - p - g, y = v - r * .17, b = bt(h, `#000000`, .93), x = Math.min(.52, y / r * .72), S = y / r - .02, C = Math.min(.99, (v + g * .5) / r), w = e => .5 - .5 * Math.cos(Math.PI * Math.min(1, Math.max(0, e))), T = a.createLinearGradient(0, 0, 0, r); for (let e = 0; e <= 48; e++) {
        let t = e / 48, n = t <= x ? bt(b, h, w(t / x)) : t < S ? h : bt(h, `#ffffff`, w((t - S) / (C - S)));
        T.addColorStop(t, n);
    } a.fillStyle = T, a.fillRect(0, 0, n, r); let E = a.getImageData(0, 0, n, r), D = E.data; for (let e = 0; e < D.length; e += 4) {
        let t = (Math.random() - .5) * 3;
        D[e] += t, D[e + 1] += t, D[e + 2] += t;
    } a.putImageData(E, 0, 0), a.font = `700 ${r * .2}px ${d}, Georgia, serif`; let O = f ? `”` : `“`, k = a.measureText(O), A = k.actualBoundingBoxLeft + k.actualBoundingBoxRight, j = k.actualBoundingBoxAscent + k.actualBoundingBoxDescent; if (a.fillStyle = s.outlineColor, a.textAlign = `left`, a.textBaseline = `alphabetic`, a.fillText(O, m(p, A) + k.actualBoundingBoxLeft, p + k.actualBoundingBoxAscent), $) {
        let e = m(p, g), t = g / 2, n = Math.max(g / $.width, g / $.height);
        a.save(), a.beginPath(), a.arc(e + t, v + t, t, 0, Math.PI * 2), a.clip(), a.imageSmoothingQuality = `high`, a.drawImage($, e + t - $.width * n / 2, v + t - $.height * n / 2, $.width * n, $.height * n), a.restore();
    } let M = $ ? f ? n - p - g - _ : p + g + _ : m(p), N = r * .048, P = r * .037; a.fillStyle = `#121216`, a.textAlign = f ? `right` : `left`, a.font = `${u} ${N}px ${l}`, a.direction = _t(e.name) ? `rtl` : `ltr`, a.fillText(e.name, M, v + g * .46), a.globalAlpha = .6, a.font = `${u} ${P}px ${l}`, a.direction = _t(e.role) ? `rtl` : `ltr`, a.fillText(e.role, M, v + g * .46 + P * 1.4), a.globalAlpha = 1; let F = vt(e.quote), I = p + j + r * .05, L = n - p * 2, ee = 1.28, R = r * .09, te = []; for (; R > r * .028 && (a.font = `${u} ${R}px ${l}`, te = yt(a, F, L), !(te.length * R * ee <= y - I)); R -= 2)
        ; a.direction = f ? `rtl` : `ltr`, a.textAlign = f ? `right` : `left`; let z = a.measureText(` `).width; return te.forEach((e, t) => { let r = f ? n - p : p, i = I + R * (.9 + t * ee); for (let t of e) {
        a.fillStyle = t.lead ? `#ffffff` : `rgba(255, 255, 255, 0.74)`, a.fillText(t.text, r, i);
        let e = a.measureText(t.text).width + z;
        r += f ? -e : e;
    } }), i; }
    function St() { t.testimonial && W && q && W.setSheet(xt()); }
    function Ct() { if (t.testimonial)
        return xt(); let e = oe(h, g), n = e.getContext(`2d`), r = q, i = (t.last && t.last.contain ? Math.min : Math.max)(h / r.width, g / r.height) * (t.last && t.last.contain ? D : 1); return n.imageSmoothingQuality = `high`, n.drawImage(r, (h - r.width * i) / 2, (g - r.height * i) / 2, r.width * i, r.height * i), e; }
    function wt(e) { let t = oe(96, 96).getContext(`2d`, { willReadFrequently: !0 }); t.drawImage(e, 0, 0, 96, 96); let n = t.getImageData(0, 0, 96, 96).data, r = (e, t) => n[(t * 96 + e) * 4 + 3] > 200, i = 96, a = 96, o = -1, s = -1; for (let e = 0; e < 96; e++)
        for (let t = 0; t < 96; t++)
            r(t, e) && (t < i && (i = t), t > o && (o = t), e < a && (a = e), e > s && (s = e)); if (o < i)
        return { l: 0, t: 0, r: 0, b: 0, radius: 0 }; let c = 0; for (; i + c < o && a + c < s && !r(i + c, a + c);)
        c++; return { l: i / 96, t: a / 96, r: (95 - o) / 96, b: (95 - s) / 96, radius: _(c * 3.414 / (o - i + 1), 0, .5) }; }
    function Tt() { ge.querySelectorAll(`source[data-srcset]`).forEach(e => { let t = e; t.srcset = t.dataset.srcset || ``, t.removeAttribute(`data-srcset`); }), ge.querySelectorAll(`img[data-src]`).forEach(e => { let t = e; t.dataset.srcset && (t.srcset = t.dataset.srcset), t.src = t.dataset.src || ``, t.removeAttribute(`data-src`), t.removeAttribute(`data-srcset`); }); }
    function Et() { Tt(), K = !1, Ie = ``, H.style.opacity = ``, e.setAttribute(`data-static`, ``), e.removeAttribute(`data-drawn`), Mt(`off`, !0); }
    function Dt() { if (!K || !G || !U)
        return; J = V.clientWidth, Y = V.clientHeight || innerHeight, Ee = J / Math.max(1, Y), Te = V.getBoundingClientRect().left; let t = st(); e.style.setProperty(`--coil-span`, ((t.to - t.from) * t.step).toFixed(4)); let n = Math.min(window.devicePixelRatio || 1, Math.max(1, i.maxDpr)) * Math.max(.4, i.quality), r = Math.max(1, Math.round(J * n)), a = Math.max(1, Math.round(Y * n)); (U.width !== r || U.height !== a) && (U.width = r, U.height = a), dt(L(Ee)), At(), Ge = ``, Me = !0, pe(); }
    function Ot() { if (!K || !Ce.length)
        return; ft(), W && W.dispose(); let e = t.options.sheet && !!q, n = we.length + +!!e; W = ae(xe, n), W ? (W.setImages(we), e && W.setSheet(Ct()), G = new R(n, e), X = NaN, Fe = NaN, Dt()) : (G = null, Et()); }
    function kt(e) { e !== Q && (Q && at && (Q.style.visibility = ``, at = !1), et &&= (et.disconnect(), null), Q = e, je = !1, it = ``, Q && (et = new IntersectionObserver(([e]) => { je = e.isIntersecting, zt(); }, { rootMargin: `10% 0px` }), et.observe(Q))); }
    function At() { let e = null; if (Z && t.flyTo) {
        let n = document.querySelectorAll(`[id="` + t.flyTo.replace(/["\\]/g, `\\$&`) + `"]`);
        for (let t = 0; t < n.length; t++) {
            let r = n[t];
            if (r.getBoundingClientRect().width > 0) {
                e = r;
                break;
            }
        }
    } if (kt(e), tt = null, nt = 0, rt = 0, !Q || !Z)
        return; for (let e = Q; e && e !== document.body; e = e.parentElement) {
        let t = getComputedStyle(e);
        if (t.position === `sticky`) {
            tt = e, nt = parseFloat(t.top) || 0;
            break;
        }
    } rt = parseFloat(getComputedStyle(Q).borderTopLeftRadius) || 0; let n = Q.querySelector(`img`), r = Ye || Je; r && (Ye || !(t.last && t.last.contain)) && (r.style.objectPosition = n ? getComputedStyle(n).objectPosition : `50% 50%`); }
    function jt() { let e = t.last, n = document.createElement(`div`); n.setAttribute(`aria-hidden`, `true`), Object.assign(n.style, { position: `fixed`, left: `0`, top: `0`, margin: `0`, zIndex: `8`, display: `none`, pointerEvents: `none`, willChange: `transform, width, height` }); let i = document.createElement(`div`); Object.assign(i.style, { position: `absolute`, left: `0`, top: `0`, width: `100%`, height: `100%`, transformStyle: `preserve-3d` }), n.appendChild(i); let a = (e, t, n) => { let a = document.createElement(`div`); Object.assign(a.style, { position: `absolute`, left: `0`, top: `0`, width: `100%`, height: `100%`, overflow: `hidden`, backfaceVisibility: `hidden`, transform: n ? `rotateY(180deg)` : `none` }), a.style.setProperty(`-webkit-backface-visibility`, `hidden`); let o = document.createElement(`img`); o.alt = ``, o.decoding = `async`, o.crossOrigin = `anonymous`; let s = r ? `` : t || (ht(e) ? mt.map(t => `${e}?scale-down-to=${t} ${t}w`).join(`, `) : ``); return s && (o.srcset = s, o.sizes = `100vw`), o.src = r ? pt(e, t, h) : e, Object.assign(o.style, { position: `absolute`, left: `0`, top: `0`, width: `100%`, height: `100%`, maxWidth: `none`, objectFit: `cover`, objectPosition: `50% 50%` }), a.appendChild(o), i.appendChild(a), { side: a, img: o }; }, o = a(e.src, e.srcSet, !1); if (Xe = i, Ze = o.side, Je = o.img, t.portrait && t.portrait !== e.src) {
        let e = a(t.portrait, ``, !0);
        Qe = e.side, Ye = e.img;
    } return document.body.appendChild(n), n; }
    function Mt(e, t) { let n = !t; Q && n !== at && (Q.style.visibility = n ? `hidden` : ``, at = n), e !== it && (it = e, ot = !0, Z && (Z.style.display = e === `flying` ? `block` : `none`), G && (G.hideSheet = e === `flying` || e === `landed`)); }
    function Nt(e, n) { if (!Z || !Je || !Ze || !Xe || !Q || !G || !G.withSheet) {
        G && (G.hideSheet = !1);
        return;
    } let r = Q.getBoundingClientRect(); if (r.width < 1 || r.height < 1) {
        Mt(`card`, !0);
        return;
    } let a = tt ? nt + (r.top - tt.getBoundingClientRect().top) : Math.round((Y - r.height) / 2), s = r.top <= a + .5, c = Math.max(.2, i.outro), l = (G.count - 1 + c * .5 - n.from) * n.step, u = (n.to - n.from) * n.step, d = e => !e || e.complete && e.naturalWidth > 0; if (X < l || !d(Je) || !d(Ye)) {
        Mt(`card`, s);
        return;
    } if (s) {
        Mt(`landed`, !0);
        return;
    } let f = e => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2, p = L(Ee).share * J, m = p / o, h = !!(t.last && t.last.contain), g = h && q ? q.width / Math.max(1, q.height) : o, b = h ? Math.min(p, m * g) * D : p, x = f(_((X - l) / Math.max(1e-4, u - l), 0, 1)), S = Math.min(_(i.sheetWidth, .3, 1.2) * J, Y * _(i.sheetTall, .15, 1) * g), C = v(b, S, x), w = C / g, T = e + (r.top - a) / Math.max(1, Y), E = _((X - u) / Math.max(1e-4, T - u), 0, 1), O = f(E), k = v(C, r.width, O), A = v(w, r.height, O); Z.style.width = `${k.toFixed(2)}px`, Z.style.height = `${A.toFixed(2)}px`, Z.style.transform = `translate3d(${v(Te + (J - C) / 2, r.left, O).toFixed(2)}px, ${v((Y - w) / 2, a, O).toFixed(2)}px, 0)`; let j = h ? y(0, .35, E) : 1, M = 1 / Math.max(.2, 1 - ($e.l + $e.r) * j), N = 1 / Math.max(.2, 1 - ($e.t + $e.b) * j); Je.style.width = `${(M * 100).toFixed(3)}%`, Je.style.height = `${(N * 100).toFixed(3)}%`, Je.style.left = `${(-$e.l * j * M * 100).toFixed(3)}%`, Je.style.top = `${(-$e.t * j * N * 100).toFixed(3)}%`; let P = h ? $e.radius * Math.min(k, A) : _(i.corner, 0, .5) * m; if (Qe) {
        let e = y(.5, 1, E), t = r.left + r.width / 2 >= Te + J / 2 ? 1 : -1;
        Z.style.perspective = `${(Math.max(k, A) * 2.4).toFixed(0)}px`, Xe.style.transform = `rotateY(${(t * 180 * e).toFixed(2)}deg)`, Ze.style.borderRadius = `${(P * j).toFixed(2)}px`, Qe.style.borderRadius = `${v(P, rt, y(.75, 1, E)).toFixed(2)}px`;
    }
    else
        Ze.style.borderRadius = `${v(P * j, rt, y(.35, 1, E)).toFixed(2)}px`; Mt(`flying`, !1); }
    function Pt(e) { let r = t.projects.length, i = !!(t.testimonial && G && G.withSheet), o = r + +!!i, s = _(Math.round(e), 0, Math.max(0, o - 1)), u = i && s === r ? Math.max(0, r - e) : Math.abs(e - s), d = o ? 1 - y(.3, .48, u) : 0; s !== He && o && (He = s, n(s)); let f = d.toFixed(2); f !== Ue && (Ue = f, V.style.setProperty(`--caption`, f)); let p = s < r ? t.projects[s].link : t.testimonial ? t.testimonial.link : ``, m = d > .5 && o > 0 && !!p; if (m !== We && (We = m, V.toggleAttribute(`data-front`, m)), !m || !G)
        return; let h = G.cards[s], g = Math.max(.05, c.z - h.z), v = J / (2 * l * g), b = a.w * h.scale * Math.abs(Math.cos(h.ry)) * v, x = a.h * h.scale * v, S = J / 2 + h.x * v - b / 2, C = Y / 2 - h.y * v - x / 2, w = `${S.toFixed(0)}|${C.toFixed(0)}|${b.toFixed(0)}|${x.toFixed(0)}`; w !== Ge && (Ge = w, V.style.setProperty(`--front-w`, `${b.toFixed(0)}px`), V.style.setProperty(`--front-h`, `${x.toFixed(0)}px`), V.style.setProperty(`--front-x`, `${S.toFixed(0)}px`), V.style.setProperty(`--front-y`, `${C.toFixed(0)}px`)); }
    let Ft = 0, It = 0, Lt = !1;
    function Rt(e = !1) { Re && (cancelAnimationFrame(Re), Lt = e), Re = 0, Ne = 0, e || (Ft = 0); }
    function zt() { !Re && K && !Se && !document.hidden && (Ae || je) && (Re = requestAnimationFrame(Bt)); }
    function Bt(n) { if (!K || !G || !W || !U || !Ae && !je) {
        Rt();
        return;
    } Re = requestAnimationFrame(Bt), Lt &&= (It && (Ft = n - It - 1e3 / 60), !1); let r = n - Ft; It = r; let o = Ne ? _((r - Ne) / 1e3, 1 / 240, .064) : 1 / 60; Ne = r, ++ze % 60 == 0 && (lt(), Z && t.flyTo && !Q && At()); let s = st(), c = -he.getBoundingClientRect().top / Math.max(1, Y), l = Me; (!Number.isFinite(Fe) || Math.abs(c - Fe) > .9) && (l = !0), Fe = c; let u = X; X = l || !Number.isFinite(X) || i.smooth >= .999 ? c : b(X, c, -Math.log(1 - _(i.smooth, .01, .99)) * 60, o); let d = Math.min(s.from + X / s.step, s.to); if (Nt(c, s), !Ae)
        return; let f = G.withSheet && t.options.hideLead ? y(-1.1, -.8, d - (G.count - 1)) : 0, p = f < .001 ? `` : (1 - f).toFixed(3); if (p !== Ie && (Ie = p, H.style.opacity = p), Pe += o, !(l || ot || Math.abs(X - u) > 1e-5 || Math.abs(G.spin) > .002) && Pe < 1 / Math.max(6, i.idleFps))
        return; let m = Math.min(Pe, .1); Pe = 0, ot = !1; let h = G.update(d, r / 1e3, m, l, Ee); Pt(d), W.draw({ cards: G.data, order: G.order, visible: G.visible, viewProj: te(Ke, Ee, G.lens), width: U.width, height: U.height, time: r / 1e3, dt: m, reset: l, motion: +!!t.options.float, side: t.options.rtl ? -1 : 1, film: t.options.springs ? _(i.film, 0, 1) : 0, give: Math.max(.005, i.give) * a.h * h.size, centreHz: Math.max(.5, i.centreHz), edgeHz: Math.max(.2, i.edgeHz), centreZeta: _(i.centreZeta, .02, 1), edgeZeta: _(i.edgeZeta, .02, 1), shutter: t.options.motionBlur ? Math.max(0, i.shutter) : 0, sheen: Math.max(0, i.sheen), sharpness: Math.max(1, i.sharpness), fresnel: Math.max(0, i.fresnel), corner: _(i.corner, 0, .5), haze: Ve, blur: Math.max(0, i.blur), near: h.near, far: h.far, fade: h.fade, wash: _(i.wash, 0, 1) }), Me = !1, Le || (Le = !0, e.setAttribute(`data-drawn`, ``)); }
    function Vt() { if (be.matches)
        return; let t = e => 1 - (1 - e) ** 3, n = e => e < .5 ? 4 * e * e * e : 1 - (-2 * e + 2) ** 3 / 2, r = !1, i = !1, a = 0, o = (e, t) => { H.style.setProperty(`--rise`, e.toFixed(4)), ye.style.setProperty(`--sx`, t.toFixed(1)); }, s = () => { cancelAnimationFrame(a), r = i = !1, ye.style.setProperty(`--band`, (ye.getBoundingClientRect().width * .95).toFixed(1)), o(0, 0); }, c = () => { if (r || i)
        return; r = !0; let e = ye.getBoundingClientRect().width, s = e * .95, c = performance.now(); ye.style.setProperty(`--band`, s.toFixed(1)); let l = u => { let d = u - c; o(t(_(d / 1100, 0, 1)), n(_((d - 180) / 1300, 0, 1)) * (e + s)), d < 1500 ? a = requestAnimationFrame(l) : (r = !1, i = !0, o(1, 99999)); }; a = requestAnimationFrame(l); }; e.setAttribute(`data-sweep`, ``), s(); let l = new IntersectionObserver(([e]) => { e.isIntersecting ? c() : e.boundingClientRect.top > 0 && s(); }, { threshold: .6 }); l.observe(H), qe.push(() => { cancelAnimationFrame(a), l.disconnect(), e.removeAttribute(`data-sweep`), H.style.removeProperty(`--rise`), ye.style.removeProperty(`--sx`), ye.style.removeProperty(`--band`); }); }
    async function Ht() { C(i.cardAspect), ut(), Vt(), lt(); let n = () => { be.matches && Tt(); }; if (be.addEventListener(`change`, n), qe.push(() => be.removeEventListener(`change`, n)), be.matches) {
        Tt();
        return;
    } if (U = document.createElement(`canvas`), U.className = `cg__canvas`, U.setAttribute(`aria-hidden`, `true`), ve.appendChild(U), xe = U.getContext(`webgl2`, { alpha: !0, premultipliedAlpha: !0, antialias: !0, depth: !1, stencil: !1, powerPreference: matchMedia("(max-width: 809.98px)").matches ? `default` : `high-performance` }), !xe) {
        U.remove(), U = null, e.setAttribute(`data-static`, ``), Tt();
        return;
    } let a = e => { e.preventDefault(), Et(); }; U.addEventListener(`webglcontextlost`, a), qe.push(() => U && U.removeEventListener(`webglcontextlost`, a)), K = !0, t.last && t.flyTo && (Z = jt()); let o = r ? de() : 0; le = o * (window.devicePixelRatio || 1), ue = fe(o); let s = await Promise.all(ue.map(e => e ? ce(e).catch(() => null) : null)), c = t.last, l = t.options.sheet && c ? await ce(pt(c.src, c.srcSet, h)).catch(() => null) : null; if (t.testimonial) {
        let e = document.fonts, n = getComputedStyle(me(`caption`)), [r] = await Promise.all([t.testimonial.photo ? ce(pt(t.testimonial.photo, ``, 256)).catch(() => null) : null, e && e.load ? e.load(`${n.fontWeight || `500`} 64px ${n.fontFamily}`).catch(() => null) : null, e && e.load ? e.load(`700 64px ${getComputedStyle(H).fontFamily}`).catch(() => null) : null]);
        $ = r;
    } if (Se || !K || (Ce = s, q = t.testimonial ? $ || oe(1, 1) : l, q && c && c.contain && ($e = wt(q)), Ot(), !K))
        return; let u = new ResizeObserver(Dt); u.observe(V); let d = new IntersectionObserver(([e]) => { Ae = e.isIntersecting, Ae && (Me = !0), zt(); }, { rootMargin: `10% 0px` }); d.observe(he); let f = () => { document.hidden ? Rt(!0) : zt(); }; document.addEventListener(`visibilitychange`, f); let p = () => { Se || (ut(), Dt(), St()); }, m = document.fonts; m && m.addEventListener && m.addEventListener(`loadingdone`, p); let g = e => { let t = e.target.closest(`a`); if (!K || !G || !t)
        return; let n = Number(t.getAttribute(`data-index`)), r = st(), i = he.getBoundingClientRect().top + window.scrollY + (n - r.from) * r.step * Y; requestAnimationFrame(() => window.scrollTo({ top: i, behavior: `auto` })); }; ge.addEventListener(`focusin`, g); let _ = e => { if (e.pointerType !== `mouse`)
        return; let t = V.getBoundingClientRect(); V.style.setProperty(`--cursor-x`, `${(e.clientX - t.left).toFixed(1)}px`), V.style.setProperty(`--cursor-y`, `${(e.clientY - t.top).toFixed(1)}px`); }; V.addEventListener(`pointermove`, _, { passive: !0 }), qe.push(() => { u.disconnect(), d.disconnect(), document.removeEventListener(`visibilitychange`, f), m && m.removeEventListener && m.removeEventListener(`loadingdone`, p), ge.removeEventListener(`focusin`, g), V.removeEventListener(`pointermove`, _); }), Re = requestAnimationFrame(Bt); }
    return Ht().catch(() => { if (!Se) Et(); }), { update(e) { let n = e.params.cardAspect !== i.cardAspect; Object.assign(i, e.params), Object.assign(t.options, e.options), !Se && K && (n && C(i.cardAspect), W && W.setTaps(i.taps), n ? Ot() : Dt()); }, destroy() { Se = !0, K = !1, cancelAnimationFrame(Re); for (let e of qe)
            e(); if (kt(null), Z && (Z.remove(), Z = null, Je = Ye = null, Xe = Ze = Qe = null), W &&= (W.dispose(), null), xe) {
            let e = xe.getExtension(`WEBGL_lose_context`);
            e && e.loseContext(), xe = null;
        } U &&= (U.width = U.height = 1, U.remove(), null), Ce = [], we = [], q = null, $ = null, G = null; for (let t of [`data-static`, `data-drawn`])
            e.removeAttribute(t); e.style.removeProperty(`--glow`), H.style.opacity = ``, H.style.removeProperty(`--lead-size`), V.removeAttribute(`data-front`); for (let e of [`--caption`, `--front-w`, `--front-h`, `--front-x`, `--front-y`, `--cursor-x`, `--cursor-y`])
            V.style.removeProperty(e); } };
}
var M = e => `
${e} { display: block; }
${e} .cg__runway { display: none; }
${e} .cg__frame { position: relative; height: auto; padding: 72px 16px; overflow: visible; }
${e} .cg__lead { font-size: clamp(2.6rem, 4.2vw, 4rem); }
${e} .cg__poster {
  position: relative; z-index: 1; width: min(1100px, 100%); height: auto; margin: 48px auto 0; overflow: visible;
  clip-path: none; white-space: normal; display: grid; grid-template-columns: repeat(3, 1fr); gap: 12px;
}
${e} .cg__poster img { display: block; }
${e} .cg__gl, ${e} .cg__front, ${e} .cg__caption { display: none; }
@media (max-width: 720px) { ${e} .cg__poster { grid-template-columns: repeat(2, 1fr); } }
`, N = `
.cg {
  --paper: #d8d8d8; --ink: #111; --accent: #fe4701; --glow: .1; --noise: .14;
  --ink-soft: #6d6d6d; --ink-faint: #c2c2c2;
  --card-aspect: 1.5091; --ease-out: cubic-bezier(.22, 1, .36, 1);
  --sweep-dir: 90deg; --pool-a: 90%; --pool-b: 6%;
  position: relative; width: 100%; display: grid; isolation: isolate;
  background: var(--paper); color: var(--ink); -webkit-font-smoothing: antialiased;
}
.cg[dir="rtl"] { --sweep-dir: 270deg; --pool-a: 10%; --pool-b: 94%; }
@supports (color: color-mix(in srgb, red, blue)) {
  .cg {
    --ink-soft: color-mix(in srgb, var(--ink) 58%, var(--paper));
    --ink-faint: color-mix(in srgb, var(--ink) 12%, var(--paper));
  }
}
.cg, .cg *, .cg *::before, .cg *::after { box-sizing: border-box; }
.cg__sr { position: absolute; top: 0; left: 0; width: 1px; height: 1px; padding: 0; margin: -1px; overflow: hidden; clip-path: inset(50%); white-space: nowrap; border: 0; }
.cg__probe { position: absolute; width: 0; height: 0; visibility: hidden; color: var(--paper); border-top-color: var(--ink); outline-color: var(--accent); }

.cg__runway { grid-area: 1 / 1; pointer-events: none; height: calc(100vh * (var(--coil-span, 6) + 1)); height: calc(100svh * (var(--coil-span, 6) + 1)); }
.cg__frame {
  grid-area: 1 / 1; align-self: start; position: sticky; top: 0; height: 100vh; height: 100svh;
  display: flex; flex-direction: column; align-items: center; justify-content: center;
  padding: 0 16px; overflow: clip;
}

/* Ground: soft light pools + noise, behind the stage */
.cg__ground {
  position: absolute; inset: 0; z-index: 0; pointer-events: none;
  background:
    radial-gradient(58% 48% at 50% 44%, rgb(255 255 255 / calc(var(--glow) * .92)), rgb(255 255 255 / 0) 72%),
    radial-gradient(34% 30% at var(--pool-a) 94%, rgb(255 255 255 / calc(var(--glow) * .55)), rgb(255 255 255 / 0) 70%),
    radial-gradient(30% 26% at var(--pool-b) 8%, rgb(255 255 255 / calc(var(--glow) * .45)), rgb(255 255 255 / 0) 70%),
    var(--paper);
}
.cg__ground::after {
  content: ""; position: absolute; inset: 0; opacity: var(--noise); background-size: 200px 200px;
  background-image: url("data:image/svg+xml,%3Csvg xmlns='http://www.w3.org/2000/svg' width='200' height='200'%3E%3Cfilter id='n'%3E%3CfeTurbulence type='fractalNoise' baseFrequency='.9' numOctaves='3' stitchTiles='stitch'/%3E%3CfeColorMatrix type='saturate' values='0'/%3E%3C/filter%3E%3Crect width='200' height='200' filter='url(%23n)'/%3E%3C/svg%3E");
}

.cg__lead {
  position: relative; z-index: 1; margin: 0; text-align: center; color: var(--ink);
  font-weight: 500; line-height: 1.3;
  font-size: var(--lead-size, clamp(2.6rem, 4.2vw, 4rem));
}
.cg__lead .line { display: block; width: fit-content; margin-inline: auto; white-space: nowrap; }
.cg__lead .line[hidden] { display: none; }
/* Headline intro: line 1 rises out of a clip mask, line 2 is "read" by a colour band (faint → accent → ink). */
.cg__lead .line--rise { clip-path: inset(-0.2em -0.5em); }
.cg__lead .line--rise > span { display: block; transform: translate3d(0, calc((1 - var(--rise, 1)) * 130%), 0); }
.cg[data-sweep] .cg__lead .line--sweep {
  -webkit-text-fill-color: transparent;
  background-image: linear-gradient(var(--sweep-dir),
    var(--ink) 0, var(--ink) calc((var(--sx, 9999) - var(--band, 200)) * 1px),
    var(--accent) calc((var(--sx, 9999) - var(--band, 200) * .7) * 1px), var(--accent) calc((var(--sx, 9999) - var(--band, 200) * .5) * 1px),
    var(--ink-faint) calc((var(--sx, 9999) - var(--band, 200) * .3) * 1px), var(--ink-faint) 100%);
  -webkit-background-clip: text; background-clip: text;
}

.cg__gl { position: absolute; inset: 0; z-index: 2; pointer-events: none; }
.cg__canvas {
  position: absolute; inset: 0; display: block; width: 100%; height: 100%;
  pointer-events: none; opacity: 0; transition: opacity .9s var(--ease-out);
}
.cg[data-drawn] .cg__canvas { opacity: 1; }

/* The link over the front card and the name pill take their place from the stage, which the script updates. */
.cg__front {
  position: absolute; left: 0; top: 0; z-index: 3; display: block; pointer-events: none; border-radius: 10px;
  width: var(--front-w, 0px); height: var(--front-h, 0px);
  transform: translate3d(var(--front-x, 0px), var(--front-y, 0px), 0);
}
.cg__frame[data-front] .cg__front, .cg__frame[data-front] .cg__caption { pointer-events: auto; }
.cg__caption {
  position: absolute; z-index: 4; left: 50%; bottom: clamp(20px, 5.5vh, 52px); transform: translateX(-50%);
  display: inline-flex; align-items: center; gap: 8px; padding: 10px 16px; border-radius: 999px;
  color: var(--ink); text-decoration: none; white-space: nowrap; opacity: var(--caption, 0); pointer-events: none;
  background: var(--paper); box-shadow: inset 0 0 0 1px var(--ink-faint);
}
@supports (color: color-mix(in srgb, red, blue)) {
  .cg__caption { background: color-mix(in srgb, var(--paper) 78%, transparent); -webkit-backdrop-filter: blur(12px); backdrop-filter: blur(12px); }
}
.cg__caption svg { flex: none; width: .9em; height: .9em; }
.cg[dir="rtl"] .cg__caption svg { transform: scaleX(-1); }
.cg:has(.cg__poster a:focus-visible) .cg__caption { outline: 2px solid var(--accent); outline-offset: 3px; }
/* With a mouse the name pill is the cursor: hidden until the pointer is over the front card, then it follows it.
   On touch screens it stays at the bottom of the stage as a button. */
@media (hover: hover) and (pointer: fine) {
  .cg__front { cursor: none; }
  .cg__frame .cg__caption, .cg__frame[data-front] .cg__caption {
    left: 0; top: 0; bottom: auto; opacity: 0; pointer-events: none;
    transform: translate3d(var(--cursor-x, -400px), var(--cursor-y, -400px), 0) translate(-50%, -50%) scale(.6);
    transition: opacity .18s ease-out, transform .16s cubic-bezier(.2, .8, .2, 1);
  }
  .cg__frame .cg__front:hover ~ .cg__caption {
    opacity: 1;
    transform: translate3d(var(--cursor-x, -400px), var(--cursor-y, -400px), 0) translate(-50%, -50%) scale(1);
  }
  /* Keyboard focus on a project link still shows the pill, at the bottom of the stage. */
  .cg:has(.cg__poster a:focus-visible) .cg__frame .cg__caption {
    left: 50%; top: auto; bottom: clamp(20px, 5.5vh, 52px); opacity: 1; transform: translateX(-50%);
  }
}

/* Project links: the static grid, and (visually hidden) the crawlable / keyboard list while the reel is live. */
.cg__poster { position: absolute; width: 1px; height: 1px; margin: -1px; padding: 0; overflow: hidden; clip-path: inset(50%); white-space: nowrap; list-style: none; }
.cg__poster li { min-width: 0; }
.cg__poster a { display: block; color: inherit; text-decoration: none; }
.cg__poster img {
  display: none; width: 100%; height: auto; aspect-ratio: var(--card-aspect); object-fit: cover; object-position: top;
  border-radius: 9px; background: var(--ink-faint);
}
.cg__poster span { display: block; margin-top: 10px; }
${M(`.cg.cg--static`)}
${M(`.cg[data-static]`)}
@media (prefers-reduced-motion: reduce) {${M(`.cg`)}}
`, P = [`textures-via-image`, `sized-emits-image`, `loop-stop`, `loop-stop-restart`, `no-poster-downloads`];
function F(e) { if (!e)
    return; if (typeof e == `string`)
    return e; let t = e; if (typeof t.href != `string`)
    return; let n = { ...t.pathVariables || {} }; return t.collectionItem && (n.slug = t.collectionItem), t.href.replace(/:([A-Za-z0-9_]+)/g, (e, t) => t in n ? n[t] : e); }
var I = new Set([`fontWeight`, `lineHeight`, `opacity`, `zIndex`, `flex`, `flexGrow`, `flexShrink`, `order`, `zoom`]), L = e => e.replace(/[A-Z]/g, e => `-` + e.toLowerCase());
function ee(e) { return e.startsWith(`--`) ? e : L(e); }
function R(e, t) { return t == null || typeof t == `boolean` || t === `` ? null : typeof t == `number` && t !== 0 && !I.has(e) && !e.startsWith(`--`) ? `${t}px` : String(t); }
function te(e, t) { let { DEFAULT_PROJECTS: n, DEFAULT_QUOTE: r, DEFAULT_QUOTE_BLUE: i, DEFAULT_QUOTE_PHOTO: a, DEFAULT_QUOTE_ROLE: o, buildSettings: s, coilRange: c } = t, { projects: l = n, line1: u = sceneText("أعمال مختارة."), line2: d = sceneText("صُنعت لتبقى."), headlineFont: f, captionFont: p, direction: m = `rtl`, background: h = `#d8d8d8`, ink: g = `#111111`, accent: _ = `#fe4701`, ending: v = `testimonial`, quote: y = r, quoteName: b = `Osama Gawanah`, quoteRole: x = o, quotePhoto: S, quoteLabel: C = sceneText("قالوا عني"), quoteColor: w = i, quoteLink: T, logo: E, portrait: D, flyTo: O = ``, preset: k = `tuned`, noise: A = .14, card: j, reel: M, depth: N, scroll: P, material: F, springs: I, speed: L, performance: ee, effects: R, style: te } = e, z = s(l, v === `testimonial` && String(y || ``).trim() ? { quote: String(y).trim(), name: b || ``, role: x || ``, photo: S && S.src || a, label: C || ``, link: T || `/#testimonials`, blue: w || i } : null, E, D, O, m, k, [j, M, N, P, F, I, L, ee], R), ne = JSON.stringify([z.projects, z.last, z.portrait, z.flyTo, z.testimonial, z.options.rtl, u, d, f || null, p || null]), re = JSON.stringify([z.params, z.options]), ie = z.projects.length + +!!z.options.sheet, B = c(z.params, ie, z.options.sheet), ae = { ...te, "--paper": h, "--ink": g, "--accent": _, "--noise": String(Math.min(1, Math.max(0, Number(A) || 0))), "--coil-span": ((B.to - B.from) * B.step).toFixed(4), "--card-aspect": Math.min(2.4, Math.max(.5, z.params.cardAspect)).toFixed(4) }, { fontSize: oe, textAlign: se, ...ce } = f || {}, { textAlign: le, ...ue } = p || {}; return { line1: u, line2: d, direction: m, settings: z, rootStyle: ae, leadFont: ce, labelFont: ue, quoteItem: z.testimonial ? { title: z.testimonial.label, link: z.testimonial.link } : null, contentKey: ne, motionKey: re }; }
function z({ settings: e, quoteItem: t }, n) { let r = t && n >= e.projects.length ? t : e.projects[Math.min(n, e.projects.length - 1)]; return { title: r ? r.title : ``, href: F(r && r.link) }; }
function ne(e, t) { for (let [n, r] of Object.entries(t))
    re(e, n, r); }
function re(e, t, n) { let r = R(t, n); r === null ? e.style.removeProperty(ee(t)) : e.style.setProperty(ee(t), r); }
function ie(e, t, n) { for (let r of Object.keys(t))
    r in n || re(e, r, void 0); for (let [r, i] of Object.entries(n))
    t[r] !== i && re(e, r, i); }
function B(e, t = {}, ...n) { let r = document.createElement(e); for (let [e, n] of Object.entries(t))
    n !== void 0 && r.setAttribute(e, n); return ae(r, n), r; }
function ae(e, t) { for (let n of t)
    e.appendChild(typeof n == `string` ? document.createTextNode(n) : n); }
function oe(e) { let t = e.querySelector(`:scope > section.cg`), n = t?.querySelector(`[data-cg="caption"]`), r = t?.querySelector(`[data-cg="front"]`), i = n?.querySelector(`:scope > span`); return t && n && r && i ? { section: t, caption: n, front: r, captionName: i } : null; }
function se(e) { for (let t of e.querySelectorAll(`[data-cg="poster"] img`)) {
    if (getComputedStyle(t).display !== `none`)
        continue;
    let e = t.parentElement?.tagName === `PICTURE` ? t.parentElement : null;
    for (let t of e ? e.querySelectorAll(`source[srcset]`) : [])
        t.setAttribute(`data-srcset`, t.getAttribute(`srcset`) ?? ``), t.removeAttribute(`srcset`);
    let n = t.getAttribute(`srcset`);
    n !== null && t.setAttribute(`data-srcset`, n), t.setAttribute(`data-src`, t.getAttribute(`src`) ?? ``), t.removeAttribute(`srcset`), t.removeAttribute(`src`);
} }
function ce({ line1: e, line2: t, direction: n, settings: r, rootStyle: i, leadFont: a, labelFont: o }, s) { let c = B(`section`, { class: `cg`, dir: n === `ltr` ? `ltr` : `rtl` }); ne(c, i); let l = B(`style`); l.textContent = s.STYLES; let u = B(`div`, { class: `cg__frame`, "data-cg": `frame` }), d = B(`span`, { class: `line line--rise` }, B(`span`, {}, e)); d.hidden = !e.trim(); let f = B(`span`, { class: `line line--sweep` }, t); f.hidden = !t.trim(); let p = B(`p`, { class: `cg__lead`, "data-cg": `lead`, "aria-hidden": `true` }, d, f); ne(p, a); let m = s.PATCHES.includes(`no-poster-downloads`), h = B(`ul`, { class: `cg__poster`, "data-cg": `poster` }); r.projects.forEach((e, t) => { let n = { src: e.src || void 0, srcset: e.srcSet || void 0 }, r = B(`img`, { ...m ? { "data-src": n.src, "data-srcset": n.srcset } : n, sizes: `(max-width: 720px) 50vw, 33vw`, alt: e.alt, loading: `lazy`, decoding: `async` }), i = B(`span`, {}, e.title); ne(i, o); let a = F(e.link), s = a !== void 0 && /^https?:/i.test(a); h.appendChild(B(`li`, {}, B(`a`, { "data-index": String(t), href: a, ...s ? { target: `_blank`, rel: `noopener noreferrer` } : {} }, r, i))); }); let g = B(`a`, { class: `cg__front`, "data-cg": `front`, tabindex: `-1`, "aria-hidden": `true` }), _ = B(`span`), v = document.createElementNS(`http://www.w3.org/2000/svg`, `svg`); for (let [e, t] of Object.entries({ viewBox: `0 0 16 16`, fill: `none`, stroke: `currentColor`, "stroke-width": `1.6`, "stroke-linecap": `round`, "stroke-linejoin": `round`, "aria-hidden": `true` }))
    v.setAttribute(e, t); let y = document.createElementNS(`http://www.w3.org/2000/svg`, `path`); y.setAttribute(`d`, `M4.5 11.5l7-7M5.5 4.5h6v6`), v.appendChild(y); let b = B(`a`, { class: `cg__caption`, "data-cg": `caption`, tabindex: `-1`, "aria-hidden": `true` }, _, v); return ne(b, o), ae(u, [B(`div`, { class: `cg__ground`, "aria-hidden": `true` }), p, h, B(`div`, { class: `cg__gl`, "data-cg": `gl`, "aria-hidden": `true` }), g, b, B(`i`, { class: `cg__probe`, "data-cg": `probe`, "aria-hidden": `true` })]), ae(c, [l, B(`h2`, { class: `cg__sr` }, (e + ` ` + t).trim()), B(`div`, { class: `cg__runway`, "aria-hidden": `true` }), u]), { section: c, caption: b, front: g, captionName: _ }; }
function le(e, t, n = {}) { let r = n.engine ?? h, i = n.images ?? null, a = te(t, r), o = 0, s = oe(e), c = s ?? ce(a, r); s && r.PATCHES.includes(`no-poster-downloads`) && se(s.section); let l = () => { let { title: e, href: t } = z(a, o); for (let e of [c.front, c.caption])
    t === void 0 ? e.removeAttribute(`href`) : e.setAttribute(`href`, t), t && /^https?:/i.test(t) ? (e.target = `_blank`, e.rel = `noopener noreferrer`) : (e.removeAttribute(`target`), e.removeAttribute(`rel`)); c.captionName.textContent = e; }, u = e => { o = e, l(); }; l(), s || e.appendChild(c.section); let d = r.createCoil(c.section, a.settings, u, i); return { update(t) { let n = a; if (a = te(t, r), a.contentKey !== n.contentKey) {
        d.destroy();
        let t = c.section;
        c = ce(a, r), l(), e.replaceChild(c.section, t), d = r.createCoil(c.section, a.settings, u, i);
    }
    else
        ie(c.section, n.rootStyle, a.rootStyle), l(), a.motionKey !== n.motionKey && d.update(a.settings); }, destroy() { d.destroy(), c.section.remove(); } }; }
var ue = e({ start: () => fe }), de = () => matchMedia(t.phone.query).matches ? `phone` : matchMedia(t.tablet.query).matches ? `tablet` : `desktop`;
async function fe(e, n, { engine: r, images: i = !0, breakpoint: a = null } = {}) { let o = () => a && a in n.props ? a : de(), s = i ? f(n.sources, await d()) : null, c = o(), l = le(e, n.props[c], { engine: r, images: s }); e.dataset.coilBreakpoint = c, m(e, () => n.props[c]); for (let { query: r } of Object.values(t))
    matchMedia(r).addEventListener(`change`, () => { let t = o(); t !== c && (c = t, l.update(n.props[c]), e.dataset.coilBreakpoint = c); }); return l; }
export { ue as n, fe as t };
