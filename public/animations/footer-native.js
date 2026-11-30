import { t as e } from "./gpu.js";
var t = { cell: 12, phoneCell: 12, height: 260, phoneHeight: 144, wander: .34, step: 4, scatter: .72, reach: 2.2, speed: .35, fps: 20, glyphs: .72, characters: `أسامة)(#` };
function n(e, t) { let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453; return n - Math.floor(n); }
function r(e, t) { let r = Math.floor(e), i = Math.floor(t), a = e - r, o = t - i, s = a * a * (3 - 2 * a), c = o * o * (3 - 2 * o), l = n(r, i), u = n(r + 1, i), d = n(r, i + 1), f = n(r + 1, i + 1); return l + (u - l) * s + (d - l) * c + (l - u - d + f) * s * c; }
var i = (e, t, n) => { let r = Math.min(1, Math.max(0, (n - e) / (t - e))); return r * r * (3 - 2 * r); }, a = class extends HTMLElement {
    config = { ...t };
    #e = null;
    #t = null;
    #n = null;
    #r = null;
    #i = matchMedia(`(prefers-reduced-motion: reduce)`);
    #a = new IntersectionObserver(([e]) => e?.isIntersecting ? this.#h() : this.#g(), { rootMargin: `120px 0px` });
    #o = new ResizeObserver(() => this.#m());
    #layout = new ResizeObserver(() => this.#f());
    #s = 0;
    #c = 0;
    #l = 0;
    #u = 0;
    #d = 0;
    connectedCallback() {
        this.#e = this.querySelector(`canvas`);
        this.#t = this.#e?.getContext(`2d`) ?? null;
        this.#r = this.closest(`footer`);
        const previous = this.#r?.previousElementSibling;
        const source = `[data-footer-edge-source]`;
        this.#n = previous?.matches(source) ? previous : previous?.querySelector(source) ?? null;
        if (!this.#t || !this.#r || !this.#n) return;
        window.addEventListener(`resize`, this.#f);
        window.addEventListener(`load`, this.#f);
        this.#layout.observe(this.#n);
        this.#layout.observe(this.#r);
        this.#f();
    }
    apply(e) { this.config = e, this.#p(), this.#_(); }
    disconnectedCallback() { window.removeEventListener(`resize`, this.#f), window.removeEventListener(`load`, this.#f), this.#a.disconnect(), this.#o.disconnect(), this.#layout.disconnect(), this.#g(); }
    #f = () => { let e = this.#n, t = this.#r; if (!e || !t)
        return; let gap = Math.abs(e.getBoundingClientRect().bottom - t.getBoundingClientRect().top), n = gap < 2; this.dataset.gap = String(Math.round(gap)); this.dataset.edgeState = n ? `ready` : `not-adjoining`; n && this.#p(), n !== this.hasAttribute(`data-on`) && (this.toggleAttribute(`data-on`, n), n ? (this.#o.observe(this), this.#a.observe(this)) : (this.#o.disconnect(), this.#a.disconnect(), this.#g())); };
    #p() { let e = window.innerWidth < 810 ? this.config.phoneHeight : this.config.height; this.style.setProperty(`--ft-edge`, `${e}px`); this.#r?.style.setProperty(`--footer-edge-height`, `${e}px`); }
    #m() { let e = this.#e; if (!e)
        return; let t = this.getBoundingClientRect(), n = Math.min(2, window.devicePixelRatio || 1); this.#s = t.width, this.#c = t.height, e.width = Math.round(t.width * n), e.height = Math.round(t.height * n), this.#t?.setTransform(n, 0, 0, n, 0, 0), this.#_(); }
    #h() { document.documentElement.setAttribute(`data-footer-edge-visible`, ``); if (this.#l)
        return; this.#_(); this.#u = performance.now(); let e = t => { this.#l = requestAnimationFrame(e); let n = this.#i.matches; t - this.#u < 1e3 / (n ? 4 : this.config.fps) || (n || (this.#d += Math.min(.25, (t - this.#u) / 1e3)), this.#u = t, this.#_()); }; this.#l = requestAnimationFrame(e); }
    #g() { cancelAnimationFrame(this.#l), this.#l = 0; document.documentElement.removeAttribute(`data-footer-edge-visible`); }
    #_() { let e = this.#t, t = this.#n, a = this.#r, o = this.#s, s = this.#c; if (!e || !t || !a || !o || !s)
        return; e.clearRect(0, 0, o, s); let footerStyle = getComputedStyle(a), c = footerStyle.getPropertyValue(`--footer-edge-upper`).trim() || getComputedStyle(t).backgroundColor, l = footerStyle.getPropertyValue(`--footer-edge-lower`).trim() || footerStyle.backgroundColor, ink = footerStyle.color ? `color-mix(in srgb, ${c} 92%, ${footerStyle.color} 8%)` : c; if (c === l) { this.dataset.edgeState = `same-color`; return; } this.dataset.edgeState = `drawing`; e.fillStyle = c, e.fillRect(0, 0, o, s / 2), e.fillStyle = l, e.fillRect(0, s / 2, o, s / 2); let u = this.config, d = window.innerWidth < 810 ? u.phoneCell : u.cell, f = Math.ceil(o / d), p = Math.max(2, 2 * Math.round(s / d / 2)), m = s / p, h = p / 2, g = this.#d * u.speed, _ = u.characters, v = new Path2D, y = new Path2D, b = []; for (let e = 0; e < f; e++) {
        let t = Math.floor(e / u.step), a = (r(e * .05, g) - .5) * 1.5 + (r(t * .9 + 20, g * 1.6) - .5) * .9, o = Math.min(.9, Math.max(.1, .5 + u.wander * a));
        for (let t = 0; t < p; t++) {
            let r = (t + .5) / p, a = (r - o) * p, s = n(e * 1.3 + 7, t * 2.1 + Math.floor(g * 3 + n(e, t) * 5)), c = u.scatter * Math.exp(-Math.abs(a) / u.reach) * (1 - i(.2, 0, r)) * (1 - i(.8, 1, r)), l = a < 0 ? s >= c : s < c, f = e * d, x = t * m;
            if (l && t >= h ? v.rect(f, x, d, m) : !l && t < h && y.rect(f, x, d, m), Math.abs(a) < 2.5 && n(e + .5, t + Math.floor(g * 4 + n(t, e) * 9)) < u.glyphs) {
                let r = n(e * 3.7, t * 5.3 + Math.floor(g * 2));
                b.push([_[Math.floor(r ** 1.8 * _.length)] ?? `+`, f + d / 2, x + m / 2, l]);
            }
        }
    } e.fillStyle = c, e.fillStyle = ink, e.fill(v), e.fillStyle = l, e.fill(y), e.font = `${Math.round(d * .85)}px ui-monospace, Menlo, Consolas, monospace`, e.textAlign = `center`, e.textBaseline = `middle`; for (let t of [!0, !1]) {
        e.fillStyle = t ? l : c, t || (e.fillStyle = ink), e.globalAlpha = t ? .85 : .75;
        for (let [n, r, i, a] of b)
            a === t && e.fillText(n, r, i);
    } e.globalAlpha = 1; }
};
customElements.get(`footer-edge`) || customElements.define(`footer-edge`, a);
var o = { density: 1.15, grain: 2, hold: .12, fall: 2.4, gravity: 1700, spring: 55, spread: .3, packing: 1, radius: 80, force: 1400 }, s = [`vState`], c = `
precision highp float;
uniform vec2 uSize;
uniform vec4 uBox;
uniform vec4 uPile;
uniform float uProgress;

float hash11(float n) {
  return fract(sin(n * 127.1) * 43758.5453);
}

vec2 homeOf(vec2 home) {
  return uBox.xy + home * uBox.zw;
}

vec2 slotOf(vec2 slot) {
  return vec2(uPile.x + slot.x * uPile.z, uPile.y + slot.y * uPile.w);
}
`, l = `#version 300 es
${c}
layout(location = 0) in vec2 aHome;
layout(location = 1) in vec2 aSlot;
layout(location = 2) in vec4 aMeta;
layout(location = 4) in vec4 aState;
uniform float uDt;
uniform float uGravity;
uniform float uSpring;
uniform float uRadius;
uniform float uForce;
uniform vec3 uPointer;
uniform vec2 uPointerVel;
out vec4 vState;
void main() {
  float seed = aMeta.y;
  vec2 pos = aState.xy;
  vec2 speed = aState.zw;
  vec2 home = homeOf(aHome);
  vec2 slot = slotOf(aSlot);
  bool loose = uProgress > aMeta.x;

  // The pointer throws the grains it sweeps past, whichever state they are in.
  vec2 away = pos - uPointer.xy;
  float dist = max(length(away), 1.0);
  float touch = exp(-dist * dist / (uRadius * uRadius)) * uPointer.z;
  speed += (away / dist * uForce + uPointerVel * 2.5) * touch * uDt;

  if (!loose) {
    float pull = uSpring * (0.7 + 0.6 * seed);
    speed += ((home - pos) * pull - speed * 1.7 * sqrt(pull)) * uDt;
    pos += speed * uDt;
    if (distance(pos, home) < 0.05 && length(speed) < 2.0) {
      pos = home;
      speed = vec2(0.0);
    }
  } else {
    // Letting go: a small push of its own, so no two grains leave the same way.
    if (distance(pos, home) < 0.01 && length(speed) < 0.01) {
      speed = vec2((hash11(seed * 91.3) - 0.5) * 110.0, (hash11(seed * 17.7) - 0.25) * 70.0);
    }
    float weight = 0.75 + 0.5 * hash11(seed * 53.1);
    speed.x += ((slot.x - pos.x) * 9.0 - speed.x * 5.0) * uDt;
    speed.y -= uGravity * weight * uDt;
    pos += speed * uDt;
    if (pos.y <= slot.y) {
      pos.y = slot.y;
      speed.y = speed.y < -220.0 ? -speed.y * 0.16 : 0.0;
      speed.x *= 0.7;
    }
  }
  vState = vec4(pos, speed);
  gl_Position = vec4(0.0, 0.0, 0.0, 1.0);
}`, u = `#version 300 es
precision mediump float;
out vec4 outColor;
void main() {
  outColor = vec4(0.0);
}`, d = `#version 300 es
${c}
layout(location = 0) in vec2 aHome;
layout(location = 1) in vec2 aSlot;
layout(location = 2) in vec4 aMeta;
layout(location = 3) in vec3 aColor;
layout(location = 4) in vec4 aState;
uniform float uDpr;
uniform float uGrain;
uniform float uStill;
out vec4 vColor;
void main() {
  vec2 slot = slotOf(aSlot);
  bool loose = uProgress > aMeta.x;
  // Without the simulation (reduced motion) a grain is simply where the fall's clock says it belongs.
  vec2 pos = uStill > 0.5 ? (loose ? slot : homeOf(aHome)) : aState.xy;
  gl_Position = vec4(pos / uSize * 2.0 - 1.0, 0.0, 1.0);
  gl_PointSize = uGrain * uDpr * (0.75 + 0.6 * aMeta.w);
  // On the mound a grain takes its slot's shade: lit along the surface, darker inside.
  float landed = loose ? smoothstep(46.0, 4.0, distance(pos, slot)) : 0.0;
  vec3 color = aColor * mix(1.0, aMeta.z, landed);
  vColor = vec4(clamp(color, 0.0, 1.0), 1.0);
}`, f = `#version 300 es
precision mediump float;
in vec4 vColor;
out vec4 outColor;
void main() {
  outColor = vColor;
}`, p = 16e4, m = 260, h = 260, g = .94, _ = .5, v = .6, y = 1200, b = 11;
function x(e, t, n, r) { let i = e.createProgram(); for (let [r, a] of [[e.VERTEX_SHADER, t], [e.FRAGMENT_SHADER, n]]) {
    let t = e.createShader(r);
    if (!t)
        return null;
    e.shaderSource(t, a), e.compileShader(t), e.attachShader(i, t), e.deleteShader(t);
} if (r && e.transformFeedbackVaryings(i, r, e.INTERLEAVED_ATTRIBS), e.linkProgram(i), !e.getProgramParameter(i, e.LINK_STATUS))
    return null; let a = {}, o = e.getProgramParameter(i, e.ACTIVE_UNIFORMS); for (let t = 0; t < o; t++) {
    let n = e.getActiveUniform(i, t)?.name.replace(/\[0\]$/, ``);
    n && (a[n] = e.getUniformLocation(i, n));
} return { program: i, uniforms: a }; }
function S(e, t) { let n = (e, t) => { let n = Math.sin(e * 127.1 + t * 311.7) * 43758.5453; return n - Math.floor(n); }, r = Math.floor(e), i = Math.floor(t), a = e - r, o = t - i, s = a * a * (3 - 2 * a), c = o * o * (3 - 2 * o), l = n(r, i) + (n(r + 1, i) - n(r, i)) * s; return l + (n(r, i + 1) + (n(r + 1, i + 1) - n(r, i + 1)) * s - l) * c; }
var C = e => Math.abs(e) >= 1 ? 0 : Math.cos(Math.PI * e / 2) ** 2;
function w(e, t) { let n = Math.abs(e), r = 1; for (let i = 0; i < 14; i++) {
    let i = (n + r) / 2;
    i * C(e / i) >= t ? r = i : n = i;
} return r; }
var T = 2 ** 20;
function E(e, t) { let n = 1 / 0, r = -1 / 0; for (let i of e) {
    let e = t(i);
    e < n && (n = e), e > r && (r = e);
} let i = r > n ? (T - 1) / (r - n) : 0, a = new Float64Array(e.length); for (let r = 0; r < e.length; r++) {
    let o = e[r] ?? 0;
    a[r] = Math.floor((t(o) - n) * i) * T + o;
} a.sort(); for (let t = 0; t < e.length; t++)
    e[t] = (a[t] ?? 0) % T; return e; }
async function D(e) { let t = new Image; t.decoding = `async`, t.src = e; try {
    await t.decode();
}
catch {
    return null;
} let n = m, r = Math.max(1, Math.round(n * t.naturalHeight / Math.max(1, t.naturalWidth))), i = document.createElement(`canvas`); i.width = n, i.height = r; let a = i.getContext(`2d`, { willReadFrequently: !0 }); if (!a)
    return null; a.drawImage(t, 0, 0, n, r); let o = a.getImageData(0, 0, n, r).data, s = new Float64Array(n * r), c = 0; for (let e = 0; e < s.length; e++) {
    let t = o[e * 4] ?? 0, n = o[e * 4 + 1] ?? 0, r = o[e * 4 + 3] ?? 0;
    c += +(r > 128 && t > 70 && t > n * 1.6), s[e] = c;
} return c > 0 ? { width: n, height: r, pixels: o, inked: s, total: c } : null; }
var O = class extends HTMLElement {
    config = { ...o };
    #e = null;
    #t = null;
    #n = null;
    #r = null;
    #i = null;
    #a = [null, null];
    #o = [null, null];
    #s = 0;
    #c = 0;
    #l = null;
    #u = { width: 1, height: 1, dpr: 1 };
    #d = { x: 0, y: 0, width: 1, height: 1 };
    #f = { x: 0, y: 0, half: 1, height: 1 };
    #p = window.matchMedia(`(prefers-reduced-motion: reduce)`).matches;
    #m = !1;
    #h = 0;
    #g = 0;
    #_ = 0;
    #v = !1;
    #y = { x: 0, y: 0, tx: 0, ty: 0, vx: 0, vy: 0, strength: 0, inside: !1, placed: !1 };
    #b = [];
    #x = null;
    #S = null;
    #C = document.querySelector(`.site-nav`);
    connectedCallback() { if (this.#t = this.querySelector(`canvas`), this.#x = this.closest(`footer`), this.#S = this.#x?.querySelector(`.ft__mark`) ?? null, window.addEventListener(`scroll`, this.#T, { passive: !0 }), window.addEventListener(`resize`, this.#T), this.#T(), !this.#t || !this.dataset.src)
        return; let e = new IntersectionObserver(t => { if (!t.some(e => e.isIntersecting))
        return; e.disconnect(); let n = () => void this.#w(); `requestIdleCallback` in window ? requestIdleCallback(n, { timeout: 600 }) : setTimeout(n, 0); }, { rootMargin: `150% 0px` }); e.observe(this), this.#b = [e]; }
    async #w() { if (!this.isConnected || this.#e) return; this.dataset.sandState = `checking-gpu`; if (!await e()) { this.dataset.sandState = `gpu-unavailable`; return; } if (!this.isConnected || this.#e) return; this.dataset.sandState = `initializing`; let t = this.#t?.getContext(`webgl2`, { alpha: !0, premultipliedAlpha: !0, antialias: !1, depth: !1, stencil: !1 }); if (!t || !this.#t || !this.dataset.src || (this.#n = x(t, d, f), this.#r = x(t, l, u, s), !this.#n || !this.#r) || (await new Promise(e => setTimeout(e)), this.#l = await D(this.dataset.src), await new Promise(e => setTimeout(e)), !this.#l || !this.isConnected))
        return; this.#e = t, this.#i = t.createBuffer(), this.#a = [t.createBuffer(), t.createBuffer()], this.#o = [t.createVertexArray(), t.createVertexArray()]; let n = new ResizeObserver(() => this.#A()); n.observe(this), this.#S && n.observe(this.#S); let r = new IntersectionObserver(e => { this.#m = e.some(e => e.isIntersecting), this.#D(); }, { rootMargin: `120px` }); r.observe(this), this.#b = [n, r], document.addEventListener(`visibilitychange`, this.#D), this.#t.addEventListener(`webglcontextlost`, this.#E), this.#p || (this.#x?.addEventListener(`pointermove`, this.#O, { passive: !0 }), this.#x?.addEventListener(`pointerleave`, this.#k, { passive: !0 })), this.#A(); }
    disconnectedCallback() { cancelAnimationFrame(this.#h), this.#b.forEach(e => e.disconnect()), window.removeEventListener(`scroll`, this.#T), window.removeEventListener(`resize`, this.#T), document.removeEventListener(`visibilitychange`, this.#D), this.#t?.removeEventListener(`webglcontextlost`, this.#E), this.#x?.removeEventListener(`pointermove`, this.#O), this.#x?.removeEventListener(`pointerleave`, this.#k), this.#e?.getExtension(`WEBGL_lose_context`)?.loseContext(), this.#e = null; }
    apply(e) { this.config = e, this.#c = 0, this.#A(); }
    #T = () => { let e = this.#x; if (!e)
        return; let t = e.getBoundingClientRect(), n = Math.max(0, this.#C?.getBoundingClientRect().bottom ?? 0), r = t.top <= n + 8, i = r || t.bottom <= window.innerHeight + t.height * .19999999999999996; this.#v = i, e.toggleAttribute(`data-dark`, i), document.documentElement.toggleAttribute(`data-footer-dark`, i), document.documentElement.toggleAttribute(`data-footer-nav`, i && r); };
    #E = () => { cancelAnimationFrame(this.#h), this.#e = null, this.#x?.removeAttribute(`data-live`); };
    #D = () => { this.#p || this.#h || !this.#e || !this.#m || document.hidden || (this.#g = 0, this.#h = requestAnimationFrame(this.#M)); };
    #O = e => { let t = this.getBoundingClientRect(), n = this.#y; n.tx = e.clientX - t.left, n.ty = t.bottom - e.clientY, n.inside = !0, n.placed ||= (n.x = n.tx, n.y = n.ty, !0); };
    #k = () => { this.#y.inside = !1; };
    #A() { let e = this.#e, t = this.#t, n = this.#l; if (!e || !t || !n)
        return; let i = this.getBoundingClientRect(), a = this.#S?.getBoundingClientRect();
        if (this.clientWidth < 2 || this.clientHeight < 2 || !a || a.width < 2 || a.height < 2) { this.dataset.sandState = `waiting-for-size`; this.#x?.removeAttribute(`data-live`); return; }
        let r = this.#u; r.width = this.clientWidth, r.height = this.clientHeight, r.dpr = Math.min(window.devicePixelRatio || 1, 2), t.width = Math.round(r.width * r.dpr), t.height = Math.round(r.height * r.dpr); let o = this.#d; a.width > 1 && (o.x = a.left - i.left, o.y = i.bottom - a.bottom, o.width = a.width, o.height = a.height); let s = n.total / (n.width * n.height), c = Math.round(Math.min(p, o.width * o.height * s * this.config.density)); Math.abs(c - this.#c) > this.#c * .05 && this.#j(c), this.#N(), this.#I(), this.#c > 0 && (this.dataset.sandState = `drawing`, this.dataset.grains = String(this.#c), this.#x?.setAttribute(`data-live`, ``)), this.#D(); }
    #j(e) { let t = this.#e, n = this.#l; if (!t || !n || e < 1)
        return; let { width: r, height: i, pixels: a, inked: o, total: s } = n, { hold: c } = this.config, l = new Float32Array(e * b); for (let t = 0; t < e; t++) {
        let e = Math.random() * s, n = 0, u = o.length - 1;
        for (; n < u;) {
            let t = n + u >> 1;
            (o[t] ?? 0) > e ? u = t : n = t + 1;
        }
        let d = (n % r + Math.random()) / r, f = 1 - (Math.floor(n / r) + Math.random()) / i, p = Math.min(1, Math.max(0, .5 * f + .32 * S(d * 3.2, f * 3.2) + .18 * Math.random())), m = .88 + .24 * Math.random(), h = t * b;
        l[h] = d, l[h + 1] = f, l[h + 4] = c + (g - c) * p, l[h + 5] = Math.random(), l[h + 6] = 1, l[h + 7] = Math.random(), l[h + 8] = (a[n * 4] ?? 0) / 255 * m, l[h + 9] = (a[n * 4 + 1] ?? 0) / 255 * m, l[h + 10] = (a[n * 4 + 2] ?? 0) / 255 * m;
    } let u = new Float32Array(e * 3); for (let t = 0; t < e; t++) {
        let e = 0, n = 0;
        do
            e = Math.random() * 2 - 1, n = Math.random();
        while (n > C(e));
        u[t * 3] = e, u[t * 3 + 1] = n, u[t * 3 + 2] = w(e, n);
    } let d = Uint32Array.from({ length: e }, (e, t) => t), f = E(d, e => l[e * b + 4] ?? 0), p = E(d.slice(), e => u[e * 3 + 2] ?? 0); for (let t = 0; t < e; t += y) {
        let e = E(f.subarray(t, t + y), e => l[e * b] ?? 0), n = E(p.subarray(t, t + y), e => u[e * 3] ?? 0);
        for (let t = 0; t < e.length; t++) {
            let r = (e[t] ?? 0) * b, i = (n[t] ?? 0) * 3, a = u[i] ?? 0, o = u[i + 1] ?? 0;
            l[r + 2] = a, l[r + 3] = o, l[r + 6] = 1.06 - .34 * Math.min(1, (C(a) - o) / .55);
        }
    } this.#c = e, this.#N(), t.bindBuffer(t.ARRAY_BUFFER, this.#i), t.bufferData(t.ARRAY_BUFFER, l, t.STATIC_DRAW); let m = this.#d, h = this.#f, _ = new Float32Array(e * 4); for (let t = 0; t < e; t++) {
        let e = t * b, n = this.#_ > (l[e + 4] ?? 0);
        _[t * 4] = n ? h.x + (l[e + 2] ?? 0) * h.half : m.x + (l[e] ?? 0) * m.width, _[t * 4 + 1] = n ? h.y + (l[e + 3] ?? 0) * h.height : m.y + (l[e + 1] ?? 0) * m.height;
    } for (let e of [0, 1])
        t.bindVertexArray(this.#o[e] ?? null), t.bindBuffer(t.ARRAY_BUFFER, this.#i), [2, 2, 4, 3].reduce((e, n, r) => (t.enableVertexAttribArray(r), t.vertexAttribPointer(r, n, t.FLOAT, !1, 44, e * 4), e + n), 0), t.bindBuffer(t.ARRAY_BUFFER, this.#a[e] ?? null), t.bufferData(t.ARRAY_BUFFER, _, t.DYNAMIC_COPY), t.enableVertexAttribArray(4), t.vertexAttribPointer(4, 4, t.FLOAT, !1, 0, 0); t.bindVertexArray(null), t.bindBuffer(t.ARRAY_BUFFER, null); }
    #M = e => { if (this.#h = 0, !this.#e || !this.#m || document.hidden)
        return; let t = this.#g ? Math.min(.033, (e - this.#g) / 1e3) : 1 / 60; this.#g = e; let n = e => 1 - Math.exp(-t * e), r = Math.max(.2, this.config.fall); this.#_ = this.#v ? Math.min(1, this.#_ + t / r) : Math.max(0, this.#_ - 2 * t / r); let i = this.#y, a = (i.tx - i.x) * n(16), o = (i.ty - i.y) * n(16); i.x += a, i.y += o, i.vx += (a / t - i.vx) * n(20), i.vy += (o / t - i.vy) * n(20); let s = i.inside ? Math.min(1, Math.hypot(i.vx, i.vy) / h) : 0; i.strength += (s - i.strength) * n(s > i.strength ? 14 : 5), this.#F(t), this.#I(), this.#h = requestAnimationFrame(this.#M); };
    #N() { let e = this.#f, t = this.#d, n = Math.max(1, this.#u.width * this.config.spread / 2), r = this.#c * this.config.packing, i = t.y + t.height * _, a = Math.min(i, r / n); a > n * v && (a = Math.min(i, Math.sqrt(r * v))), e.x = this.#u.width / 2, e.y = 0, e.half = Math.max(n, a / v), e.height = Math.max(40, a); }
    #P(e) { let t = this.#e; if (!t)
        return; let { uniforms: n } = e, r = this.#d, i = this.#f; t.useProgram(e.program), t.uniform2f(n.uSize ?? null, this.#u.width, this.#u.height), t.uniform4f(n.uBox ?? null, r.x, r.y, r.width, r.height), t.uniform4f(n.uPile ?? null, i.x, i.y, i.half, i.height), t.uniform1f(n.uProgress ?? null, this.#_); }
    #F(e) { let t = this.#e, n = this.#r; if (!t || !n || !this.#c)
        return; let { uniforms: r } = n, i = this.#y, a = this.#u.width < 810; this.#P(n), t.uniform1f(r.uDt ?? null, e), t.uniform1f(r.uGravity ?? null, this.config.gravity), t.uniform1f(r.uSpring ?? null, this.config.spring), t.uniform1f(r.uRadius ?? null, this.config.radius * (a ? .75 : 1)), t.uniform1f(r.uForce ?? null, this.config.force), t.uniform3f(r.uPointer ?? null, i.x, i.y, i.strength < .004 ? 0 : i.strength), t.uniform2f(r.uPointerVel ?? null, i.vx, i.vy); let o = 1 - this.#s; t.bindVertexArray(this.#o[this.#s] ?? null), t.bindBufferBase(t.TRANSFORM_FEEDBACK_BUFFER, 0, this.#a[o] ?? null), t.enable(t.RASTERIZER_DISCARD), t.beginTransformFeedback(t.POINTS), t.drawArrays(t.POINTS, 0, this.#c), t.endTransformFeedback(), t.disable(t.RASTERIZER_DISCARD), t.bindBufferBase(t.TRANSFORM_FEEDBACK_BUFFER, 0, null), this.#s = o; }
    #I() { let e = this.#e, t = this.#t, n = this.#n; e && t && n && this.#c && (e.viewport(0, 0, t.width, t.height), e.clearColor(0, 0, 0, 0), e.clear(e.COLOR_BUFFER_BIT), e.disable(e.BLEND), e.bindVertexArray(this.#o[this.#s] ?? null), this.#P(n), e.uniform1f(n.uniforms.uDpr ?? null, this.#u.dpr), e.uniform1f(n.uniforms.uGrain ?? null, this.config.grain * (this.#u.width < 810 ? .9 : 1)), e.uniform1f(n.uniforms.uStill ?? null, +!!this.#p), e.drawArrays(e.POINTS, 0, this.#c)); }
};
customElements.get(`sand-mark`) || customElements.define(`sand-mark`, O), document.getElementById(`footer-top-btn`)?.addEventListener(`click`, () => { window.scrollTo({ top: 0, behavior: matchMedia(`(prefers-reduced-motion: reduce)`).matches ? `auto` : `smooth` }); });
