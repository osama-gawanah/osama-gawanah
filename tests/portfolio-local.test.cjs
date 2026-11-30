const { test } = require('node:test');
const assert = require('node:assert/strict');
const fs = require('node:fs');
const path = require('node:path');
const vm = require('node:vm');
const Module = require('node:module');
const ts = require('typescript');
const React = require('react');
const { renderToStaticMarkup } = require('react-dom/server');
const { parseFragment } = require('parse5');

const root = path.resolve(__dirname, '..');
const read = file => fs.readFileSync(path.join(root, file), 'utf8');
const owner = JSON.parse(read('src/data/owner.json'));
const cache = new Map();

// Render the real components on the server, without browser effects.
function loadTS(relative) {
  const filename = path.resolve(root, relative);
  if (cache.has(filename)) return cache.get(filename).exports;
  const instance = new Module(filename, module);
  instance.filename = filename;
  instance.paths = Module._nodeModulePaths(path.dirname(filename));
  const originalRequire = instance.require.bind(instance);
  instance.require = name => {
    if (name === 'next/image') return ({ fill, priority, unoptimized, ...props }) => React.createElement('img', props);
    if (name === 'next/script') return () => null;
    if (name.endsWith('.css')) return {};
    if (name === 'next-themes') return { useTheme: () => ({ resolvedTheme: 'dark' }) };
    if (name.endsWith('portfolio-shell')) return { useContact: () => () => {} };
    if (name.startsWith('@/') || name.startsWith('.')) {
      const base = name.startsWith('@/') ? path.join(root, 'src', name.slice(2)) : path.resolve(path.dirname(filename), name);
      if (base.endsWith('.json')) return JSON.parse(fs.readFileSync(base, 'utf8'));
      for (const extension of ['.ts', '.tsx']) if (fs.existsSync(base + extension)) return loadTS(base + extension);
    }
    return originalRequire(name);
  };
  cache.set(filename, instance);
  instance._compile(ts.transpileModule(fs.readFileSync(filename, 'utf8'), {
    compilerOptions: { module: ts.ModuleKind.CommonJS, target: ts.ScriptTarget.ES2020, jsx: ts.JsxEmit.ReactJSX, esModuleInterop: true },
  }).outputText, filename);
  return instance.exports;
}
const walk = node => [node, ...(node.childNodes || []).flatMap(walk), ...(node.content ? walk(node.content) : [])];
const attr = (node, key) => node.attrs?.find(a => a.name === key)?.value;

test('navbar stays hidden through idle events and tiny smooth-scroll reversals', () => {
  const { createNavigationVisibility } = loadTS('src/lib/portfolio/navigation-scroll.ts');
  const isAway = createNavigationVisibility();
  for (const y of [0, 64, 96]) assert.equal(isAway(y), false);
  assert.equal(isAway(112), true);
  for (const y of [112, 112, 111.75, 112, 111.8, 112.25, 112.25]) {
    assert.equal(isAway(y), true, 'Idle or subpixel corrections must not restart the reveal animation');
  }
  for (const y of [108, 100, 92]) assert.equal(isAway(y), true);
  assert.equal(isAway(88), false, 'A deliberate upward scroll reveals the navbar');
  assert.equal(isAway(88), false);
});

test('navbar accumulates fractional scroll travel and waits for a clear direction change', () => {
  const { createNavigationVisibility } = loadTS('src/lib/portfolio/navigation-scroll.ts');
  const isAway = createNavigationVisibility(300);
  for (let step = 0; step < 48; step++) assert.equal(isAway(300 + step / 4), false);
  assert.equal(isAway(312), true);
  for (let step = 1; step < 96; step++) assert.equal(isAway(312 - step / 4), true);
  assert.equal(isAway(288), false);
  assert.equal(isAway(299), false);
  assert.equal(isAway(300), true);
});

test('navbar returns at the page top and ignores negative elastic overscroll', () => {
  const { createNavigationVisibility } = loadTS('src/lib/portfolio/navigation-scroll.ts');
  const isAway = createNavigationVisibility(200);
  assert.equal(isAway(212), true);
  for (const y of [48, -2, 0, 12, 64, 80, 100]) assert.equal(isAway(y), false);
  assert.equal(isAway(112), true);
});

test('work section renders projects and all motion configuration without an API request', () => {
  const { WorkGallery } = loadTS('src/components/portfolio/work-gallery.tsx');
  const html = renderToStaticMarkup(React.createElement(WorkGallery));
  const nodes = walk(parseFragment(html));
  const gallery = nodes.find(n => n.tagName === 'coil-gallery');
  const poster = nodes.find(n => attr(n, "data-cg") === "poster");
  const posterRows = poster.childNodes.filter(n => n.tagName === "li");
  assert.equal(posterRows.length, 6);
  assert.match(attr(gallery, 'class'), /\bcg-container\b/);
  assert.equal(attr(gallery, 'classname'), undefined);
  const config = JSON.parse(nodes.find(n => n.tagName === 'script').childNodes[0].value);
  assert.match(html, /^<coil-gallery/);
  assert.match(html, /Mlsoon AI Commerce/);
  assert.match(html, /Noon Alif Yaa/);
  const homepageLinks = posterRows.map(row => attr(row.childNodes[0], 'href'));
  assert.ok(homepageLinks.includes('https://abaya-nine.vercel.app/'));
  assert.ok(homepageLinks.includes('https://vimtoarabia.vercel.app/'));
  assert.ok(homepageLinks.includes('https://palestine-scroll.vercel.app/'));
  assert.ok(homepageLinks.includes('https://zaydak.com/'));
  assert.doesNotMatch(html, /amjed|jaras|Subhendu|work-reference|_image\?/i);
  for (const breakpoint of ['desktop', 'tablet', 'phone']) {
    const settings = config.props[breakpoint];
    assert.equal(settings.projects.length, posterRows.length);
    if (breakpoint === "phone") assert.ok(Math.abs((settings.projects.length + settings.scroll.coilIn + settings.scroll.outro) * settings.scroll.cardStep - 4.32) < 1e-9);
    assert.deepEqual(settings.projects.map(project => project.link), homepageLinks);
    assert.equal(settings.springs.centreHz, 5.5);
    assert.equal(settings.reel.turn, .51);
    assert.equal(settings.flyTo, 'about-portrait');
    assert.equal(settings.portrait.src, owner.portrait);
    assert.equal(settings.quoteName, owner.name);
    assert.equal(settings.quoteLabel, 'طريقتي في العمل');
    for (const project of settings.projects) assert.ok(fs.existsSync(path.join(root, 'public', project.image.src)));
  }
  assert.deepEqual(config.sources, {});
});

test('the work reel renders all project links once in one list', () => {
  const { WorkReel } = loadTS('src/components/portfolio/work-reel.tsx');
  const nodes = walk(parseFragment(renderToStaticMarkup(React.createElement(WorkReel))));
  const grids = nodes.filter(node => node.tagName === 'ul' && attr(node, 'class') === 'hrh-grid');
  assert.equal(grids.length, 1);
  const cards = walk(grids[0]).filter(node => node.tagName === 'a');
  assert.equal(cards.length, owner.projects.length);
  cards.forEach((card, index) => {
    const project = owner.projects[index];
    assert.equal(attr(card, 'href'), project.href ?? project.imageView);
    assert.equal(attr(card, 'target'), project.href ? '_blank' : undefined);
    const image = walk(card).find(node => node.tagName === 'img');
    assert.equal(attr(image, 'src'), project.imageView);
  });
});

test('about section includes the owner portrait, animation stage, and complete inert CV template at render time', () => {
  const { About } = loadTS('src/components/portfolio/about.tsx');
  const html = renderToStaticMarkup(React.createElement(About));
  const nodes = walk(parseFragment(html));
  assert.match(html, /عن أسامة/);
  assert.match(html, /Osama Gawanah/);
  assert.match(html, /Lead Frontend Developer/);
  assert.match(html, /Mlsoon/);
  assert.doesNotMatch(html, /أمجد|Amjed|Senior Product Designer|Jaras|work-reference/i);
  assert.ok(nodes.some(n => attr(n, 'id') === 'about' && attr(n, 'data-footer-edge-source') === ''));
  assert.ok(nodes.some(n => attr(n, 'id') === 'about-stage'));
  assert.ok(nodes.some(n => n.tagName === 'template' && attr(n, 'id') === 'about-cv'));
  assert.ok(nodes.some(n => n.tagName === 'img' && attr(n, 'src') === owner.portrait));
  assert.equal(nodes.filter(n => attr(n, 'class') === 'abx__group abx__reveal').length, 5);
  assert.match(html, /Full-Stack Web Developer/);
  const backend = nodes.find(n => attr(n, 'id') === 'about-group-4');
  const development = nodes.find(n => attr(n, 'id') === 'about-group-5');
  assert.ok(walk(backend).some(n => attr(n, 'src') === '/images/technology/nestjs.svg'));
  assert.ok(walk(development).some(n => attr(n, 'href') === 'https://openai.com/codex/'));
});

test('retained recommendations render attributed English quotes in both locales', () => {
  const { Recommendations } = loadTS('src/components/portfolio/recommendations.tsx');
  const { PortfolioLocaleProvider } = loadTS('src/i18n/portfolio-locale.tsx');
  for (const [locale, heading, direction] of [['ar', 'التوصيات', 'rtl'], ['en', 'Recommendations', 'ltr']]) {
    const html = renderToStaticMarkup(React.createElement(PortfolioLocaleProvider, { locale }, React.createElement(Recommendations)));
    const nodes = walk(parseFragment(html));
    const section = nodes.find(node => attr(node, 'id') === 'testimonials');
    assert.equal(attr(section, 'dir'), direction);
    assert.equal(attr(section, 'data-footer-edge-source'), '');
    assert.ok(html.includes(heading));
    assert.match(html, /Osama Younis/);
    assert.match(html, /Abdallah AlBarmawi/);
    assert.deepEqual(nodes.filter(node => node.tagName === 'time').map(node => attr(node, 'datetime')), ['2024-05-01', '2025-02-04']);
    assert.deepEqual(nodes.filter(node => node.tagName === 'blockquote').map(node => attr(node, 'lang')), ['en', 'en']);
  }
});

test('all animation ES modules link locally, including the circular scene dependency', async () => {
  const directory = path.join(root, 'public/animations');
  const modules = new Map();
  const context = vm.createContext({});
  for (const name of fs.readdirSync(directory).filter(n => n.endsWith('.js'))) {
    const source = fs.readFileSync(path.join(directory, name), 'utf8');
    assert.doesNotMatch(source, /amjedosama|framerusercontent|Subhendu|Amjed|about-message\.|_astro|_emdash|\/api\/work-reference/);
    assert.doesNotMatch(source, /\bfetch\s*\(/);
    modules.set(name, new vm.SourceTextModule(source, { context, identifier: name }));
    for (const match of source.matchAll(/["']animations\/([^"']+\.js)["']/g)) assert.ok(fs.existsSync(path.join(directory, match[1])), match[1]);
  }
  for (const entry of modules.keys()) {
    const module = modules.get(entry);
    if (module.status === 'unlinked') await module.link(specifier => {
      assert.ok(specifier.startsWith('./'), specifier);
      const dependency = modules.get(specifier.slice(2));
      assert.ok(dependency, specifier);
      return dependency;
    });
    assert.equal(module.status, 'linked');
  }
});

test('section components and configuration have no reference service or remote rendering dependency', () => {
  for (const file of ['src/components/portfolio/about.tsx', 'src/components/portfolio/work-gallery.tsx', 'src/lib/portfolio/work-config.ts', 'src/app/portfolio-document.tsx', 'src/app/scene.css', 'next.config.mjs']) {
    assert.doesNotMatch(read(file), /amjedosama|work-reference|_astro|_emdash|\bfetch\s*\(|https?:\/\/[^\s"']+\.(?:css|js|png|webp|avif)/i, file);
  }
  assert.ok(!fs.existsSync(path.join(root, 'src/app/api/work-reference')) || !fs.readdirSync(path.join(root, 'src/app/api/work-reference')).includes('route.ts'));
  for (const project of owner.projects) assert.ok(fs.existsSync(path.join(root, 'public', project.imageView)), project.imageView);
  assert.ok(fs.existsSync(path.join(root, 'public', owner.portrait)));
});

const footerSymbol = '/images/osama-footer-symbol.png';

test('the actual portfolio shell mounts the native footer stage and local owner mark', () => {
  const { PortfolioShell } = loadTS('src/components/portfolio/portfolio-shell.tsx');
  const html = renderToStaticMarkup(React.createElement(PortfolioShell, null, React.createElement('main', null, React.createElement('section', { className: 'abx' }))));
  const nodes = walk(parseFragment(html));
  const footer = nodes.find(n => n.tagName === 'footer' && attr(n, 'class') === 'ft');
  assert.ok(footer);
  const content = walk(footer);
  assert.ok(content.some(n => n.tagName === 'footer-edge' && attr(n, 'class') === 'ft__edge'));
  assert.ok(content.some(n => n.tagName === 'sand-mark' && attr(n, 'class') === 'ft__grains' && attr(n, 'data-src') === footerSymbol));
  const mark = content.find(n => attr(n, 'class') === 'ft__mark');
  assert.equal(mark.tagName, 'div');
  assert.ok(walk(mark).some(n => n.tagName === 'img' && attr(n, 'src') === footerSymbol));
  const brand = content.find(n => attr(n, 'class') === 'ft__logo');
  assert.ok(walk(brand).some(n => n.tagName === 'img' && attr(n, 'src') === '/images/osama-logo.png'));
  assert.doesNotMatch(html, /amjedosama|Subhendu|أمجد|footer-float/);
  assert.ok(fs.existsSync(path.join(root, 'public', footerSymbol)));
  assert.match(read('src/app/portfolio-document.tsx'), /import "\.\/footer\.css"/);
  assert.match(read('src/app/footer.css'), /@property --ft-bg/);
  assert.doesNotMatch(read('src/app/portfolio.css'), /footer-float/);
});

async function nativeFooterEnvironment(gpuAvailable = false) {
  const callbacks = new Map(), definitions = new Map(), frames = new Map(), observers = [], resizes = [], draws = [], uniforms = {};
  const uniformNames = ['uSize', 'uBox', 'uPile', 'uProgress', 'uDt', 'uGravity', 'uSpring', 'uRadius', 'uForce', 'uPointer', 'uPointerVel', 'uDpr', 'uGrain', 'uStill'];
  const gl = {
    LINK_STATUS: 1, ACTIVE_UNIFORMS: 2, POINTS: 3,
    createProgram: () => ({}), createShader: () => ({}), createBuffer: () => ({}), createVertexArray: () => ({}),
    shaderSource() {}, compileShader() {}, attachShader() {}, deleteShader() {}, transformFeedbackVaryings() {}, linkProgram() {},
    getProgramParameter: (_program, key) => key === 1 ? true : uniformNames.length,
    getActiveUniform: (_program, index) => ({ name: uniformNames[index] }), getUniformLocation: (_program, name) => name,
    bindBuffer() {}, bufferData() {}, bindVertexArray() {}, enableVertexAttribArray() {}, vertexAttribPointer() {},
    viewport() {}, clearColor() {}, clear() {}, disable() {}, useProgram() {}, bindBufferBase() {}, enable() {}, beginTransformFeedback() {}, endTransformFeedback() {},
    uniform1f: (name, ...values) => { uniforms[name] = values; }, uniform2f: (name, ...values) => { uniforms[name] = values; },
    uniform3f: (name, ...values) => { uniforms[name] = values; }, uniform4f: (name, ...values) => { uniforms[name] = values; },
    drawArrays: (_mode, _start, count) => draws.push(count), getExtension: () => ({ loseContext() {} }),
  };
  const fills = [], backgrounds = [];
  const context2d = { drawImage() {}, setTransform() {}, clearRect() {}, fillText() {}, fill: path => fills.push(path.rects),
    fillRect(x, y, width, height) { backgrounds.push({ x, y, width, height, color: this.fillStyle }); },
    getImageData: (_x, _y, width, height) => {
      const data = new Uint8ClampedArray(width * height * 4);
      for (let i = 0; i < data.length / 2; i += 4) data.set([249, 243, 232, 255], i);
      return { data };
    },
  };
  const canvas = () => ({ width: 0, height: 0, getContext: kind => kind === 'webgl2' ? gl : context2d, addEventListener() {}, removeEventListener() {} });
  class Element {
    attrs = new Set(); dataset = {}; isConnected = true;
    rect = { top: 0, bottom: 0, left: 0, width: 1200, height: 600 };
    clientWidth = 1200; clientHeight = 600;
    canvas = canvas();
    style = { setProperty() {} };
    getBoundingClientRect() { return this.rect; }
    hasAttribute(name) { return this.attrs.has(name); }
    toggleAttribute(name, force) { force ? this.attrs.add(name) : this.attrs.delete(name); }
    setAttribute(name) { this.attrs.add(name); }
    removeAttribute(name) { this.attrs.delete(name); }
    addEventListener() {}
    removeEventListener() {}
    querySelector(selector) { return selector === 'canvas' ? this.canvas : selector === '.ft__mark' ? mark : null; }
    closest() { return footer; }
  }
  const footer = new Element(), mark = new Element(), about = new Element(), navigation = new Element(), html = new Element();
  footer.rect = { top: 700, bottom: 1300, height: 600 };
  footer.previousElementSibling = {
    matches: () => false,
    querySelector: selector => selector === '[data-footer-edge-source]' ? about : null,
  };
  about.rect = { bottom: 700 };
  navigation.rect = { bottom: 80 };
  mark.rect = { top: 64, bottom: 240, left: 512, width: 176, height: 176 };
  const styles = new Map([[about, { backgroundColor: 'rgb(20, 20, 20)' }], [footer, { backgroundColor: 'rgb(0, 0, 0)' }]]);
  const document = { documentElement: html, hidden: false, createElement: canvas, querySelector: selector => selector === '.site-nav' ? navigation : null, getElementById: () => null, addEventListener() {}, removeEventListener() {} };
  const window = {
    innerWidth: 1200, innerHeight: 1000, devicePixelRatio: 1,
    matchMedia: () => ({ matches: false }),
    addEventListener(name, callback) { if (!callbacks.has(name)) callbacks.set(name, new Set()); callbacks.get(name).add(callback); },
    removeEventListener(name, callback) { callbacks.get(name)?.delete(callback); },
  };
  const context = vm.createContext({
    HTMLElement: Element, document, window, performance: { now: () => 0 },
    Image: class { naturalWidth = 96; naturalHeight = 96; async decode() {} },
    Path2D: class { rects = 0; rect() { this.rects++; } },
    getComputedStyle: element => ({ ...styles.get(element), getPropertyValue: name => styles.get(element)?.[name] ?? '' }),
    matchMedia: window.matchMedia, setTimeout: callback => callback(),
    customElements: { get: name => definitions.get(name), define: (name, definition) => definitions.set(name, definition) },
    IntersectionObserver: class { constructor(callback) { this.callback = callback; observers.push(this); } observe() {} disconnect() {} },
    ResizeObserver: class { constructor(callback) { this.callback = callback; resizes.push(this); } observe() {} disconnect() {} },
    requestAnimationFrame: callback => { const id = frames.size + 1; frames.set(id, callback); return id; },
    cancelAnimationFrame: id => frames.delete(id),
  });
  const module = new vm.SourceTextModule(read('public/animations/footer-native.js'), { context });
  const gpu = new vm.SyntheticModule(['t'], function () { this.setExport('t', async () => gpuAvailable); }, { context });
  await module.link(() => gpu);
  await module.evaluate();
  return { definitions, callbacks, observers, frames, resizes, draws, uniforms, fills, backgrounds, footer, about, html, styles, emit: name => callbacks.get(name)?.forEach(callback => callback()) };
}

test('footer entry threshold starts its original fall clock and reverses its dark/nav state', async () => {
  const env = await nativeFooterEnvironment();
  const Sand = env.definitions.get('sand-mark');
  const sand = new Sand();
  sand.dataset.src = footerSymbol;
  sand.connectedCallback();
  assert.equal(sand.config.fall, 2.4);
  assert.equal(sand.config.gravity, 1700);
  assert.equal(sand.config.spring, 55);
  assert.equal(env.footer.hasAttribute('data-dark'), false);
  env.footer.rect = { top: 500, bottom: 1100, height: 600 };
  env.emit('scroll');
  assert.equal(env.footer.hasAttribute('data-dark'), true);
  assert.equal(env.html.hasAttribute('data-footer-dark'), true);
  assert.equal(env.html.hasAttribute('data-footer-nav'), false);
  env.footer.rect = { top: 70, bottom: 670, height: 600 };
  env.emit('scroll');
  assert.equal(env.html.hasAttribute('data-footer-nav'), true);
  env.footer.rect = { top: 700, bottom: 1300, height: 600 };
  env.emit('scroll');
  assert.equal(env.footer.hasAttribute('data-dark'), false);
  assert.equal(env.html.hasAttribute('data-footer-nav'), false);
  sand.disconnectedCallback();
  assert.equal(env.callbacks.get('scroll').size, 0);
});

test('pixel edge bridges the adjoining about section and stops drawing offscreen', async () => {
  const env = await nativeFooterEnvironment();
  const Edge = env.definitions.get('footer-edge');
  const edge = new Edge();
  edge.connectedCallback();
  assert.equal(edge.hasAttribute('data-on'), true);
  assert.equal(edge.config.height, 260);
  assert.equal(edge.config.phoneHeight, 144);
  assert.equal(edge.config.fps, 20);
  env.observers[0].callback([{ isIntersecting: true }]);
  assert.equal(env.frames.size, 1);
  assert.equal(env.html.hasAttribute('data-footer-edge-visible'), true);
  env.observers[0].callback([{ isIntersecting: false }]);
  assert.equal(env.frames.size, 0);
  assert.equal(env.html.hasAttribute('data-footer-edge-visible'), false);
  env.footer.rect = { top: 730, bottom: 1330, height: 600 };
  env.emit('resize');
  assert.equal(edge.hasAttribute('data-on'), false);
  edge.disconnectedCallback();
  assert.equal(env.callbacks.get('resize').size, 0);
  assert.equal(env.callbacks.get('load').size, 0);
});

test('GPU failure leaves the static owner mark visible', async () => {
  const env = await nativeFooterEnvironment();
  const Sand = env.definitions.get('sand-mark');
  const sand = new Sand();
  sand.dataset.src = footerSymbol;
  sand.connectedCallback();
  env.observers[0].callback([{ isIntersecting: true }]);
  await Promise.resolve();
  await Promise.resolve();
  assert.equal(env.footer.hasAttribute('data-live'), false);
  assert.equal(env.frames.size, 0);
  sand.disconnectedCallback();
});

test('pixel bridge produces painted cells between distinct section backgrounds', async () => {
  const env = await nativeFooterEnvironment();
  const Edge = env.definitions.get('footer-edge');
  const edge = new Edge();
  edge.rect = { top: 570, bottom: 830, width: 1200, height: 260 };
  edge.connectedCallback();
  env.resizes[0].callback();
  assert.equal(edge.dataset.edgeState, 'drawing');
  assert.equal(edge.canvas.width, 1200);
  assert.equal(edge.canvas.height, 260);
  assert.ok(env.fills.some(count => count > 0));
  edge.disconnectedCallback();
});

test('pixel bridge also draws when the CV is itself the section preceding the footer', async () => {
  const env = await nativeFooterEnvironment();
  const Edge = env.definitions.get('footer-edge');
  const edge = new Edge();
  const cv = {
    matches: selector => selector === '[data-footer-edge-source]',
    getBoundingClientRect: () => ({ bottom: env.footer.rect.top }),
  };
  env.styles.set(cv, { backgroundColor: 'rgb(20, 20, 20)' });
  env.footer.previousElementSibling = cv;
  edge.rect = { width: 390, height: 144 };

  edge.connectedCallback();
  env.resizes[0].callback();

  assert.equal(edge.hasAttribute('data-on'), true);
  assert.equal(edge.dataset.edgeState, 'drawing');
  assert.equal(edge.canvas.width, 390);
  assert.ok(env.fills.some(count => count > 0));
  edge.disconnectedCallback();
});

test('pixel bridge paints its full surface when held over the footer background', async () => {
  const env = await nativeFooterEnvironment();
  const Edge = env.definitions.get('footer-edge');
  const edge = new Edge();
  // Once pinned, the previous section is above the viewport and cannot supply the upper background.
  env.about.rect = { bottom: -120 };
  env.footer.rect = { top: -120, bottom: 1000, height: 1120 };
  edge.rect = { top: 0, bottom: 260, width: 1200, height: 260 };
  edge.connectedCallback();
  env.resizes[0].callback();
  assert.equal(edge.hasAttribute('data-on'), true);
  assert.equal(edge.dataset.edgeState, 'drawing');
  // Every point has an opaque base; upper/lower surfaces retain their respective section colors.
  for (const x of [0, 600, 1199]) for (const y of [0, 65, 129, 130, 195, 259]) {
    const painted = env.backgrounds.findLast(rect => x >= rect.x && x < rect.x + rect.width && y >= rect.y && y < rect.y + rect.height);
    assert.ok(painted, 'The held pixel bridge must not depend on the surface behind it');
    assert.equal(painted.color, y < 130 ? 'rgb(20, 20, 20)' : 'rgb(0, 0, 0)');
  }
  edge.disconnectedCallback();
});

test('pixel bridge stays painted through About and footer color handoffs in both scroll directions', async () => {
  const env = await nativeFooterEnvironment();
  const Edge = env.definitions.get('footer-edge');
  const edge = new Edge();
  edge.rect = { top: 0, bottom: 260, width: 1200, height: 260 };
  // Resolved theme colors remain stable while the two section backgrounds animate independently.
  Object.assign(env.styles.get(env.footer), {
    '--footer-edge-upper': 'rgb(20, 20, 20)',
    '--footer-edge-lower': 'rgb(0, 0, 0)',
  });
  edge.connectedCallback();
  env.resizes[0].callback();
  env.observers[0].callback([{ isIntersecting: true }]);
  const phases = [
    ['rgb(20, 20, 20)', 'rgb(0, 0, 0)'],
    ['rgb(0, 0, 0)', 'rgb(0, 0, 0)'],
    ['rgb(20, 20, 20)', 'rgb(0, 0, 0)'],
    ['rgb(0, 0, 0)', 'rgb(0, 0, 0)'],
    ['rgb(20, 20, 20)', 'rgb(20, 20, 20)'],
  ];
  for (let phase = 0; phase < phases.length; phase++) {
    env.styles.get(env.about).backgroundColor = phases[phase][0];
    env.styles.get(env.footer).backgroundColor = phases[phase][1];
    const painted = env.backgrounds.length;
    const [id, frame] = env.frames.entries().next().value;
    env.frames.delete(id);
    frame((phase + 1) * 100);
    assert.equal(edge.dataset.edgeState, 'drawing', 'Matching transient section colors must not erase the edge');
    assert.ok(env.backgrounds.length > painted, 'Every handoff frame must paint the bridge');
    assert.equal(env.backgrounds.at(-2).color, 'rgb(20, 20, 20)');
    assert.equal(env.backgrounds.at(-1).color, 'rgb(0, 0, 0)');
    assert.equal(env.html.hasAttribute('data-footer-edge-visible'), true);
  }
  edge.disconnectedCallback();
});

test('pixel bridge stays in the viewport without extending the footer scroll height', () => {
  const css = require('postcss').parse(read('src/app/footer.css'));
  const declarations = selector => {
    const values = {};
    css.walkRules(rule => { if (rule.selectors.includes(selector)) rule.walkDecls(d => { values[d.prop] = d.value; }); });
    return values;
  };
  const edge = declarations('.portfolio-frame .ft__edge');
  assert.equal(edge.position, 'sticky');
  assert.equal(edge.top, '0');
  assert.equal(edge['margin-block'], 'calc(var(--ft-edge,var(--footer-edge-height,260px)) / -2)');
  // Prevent the negative edge margins from collapsing through the footer and breaking adjacency.
  assert.equal(declarations('.portfolio-frame .ft').display, 'flow-root');
});

test('sand does not hide its fallback before a sized canvas can actually draw grains', async () => {
  const env = await nativeFooterEnvironment(true);
  const Sand = env.definitions.get('sand-mark');
  const sand = new Sand();
  sand.dataset.src = footerSymbol;
  sand.config.density = .001;
  sand.clientHeight = 0;
  sand.rect = { top: 0, bottom: 600, left: 0, width: 1200, height: 600 };
  sand.connectedCallback();
  env.observers[0].callback([{ isIntersecting: true }]);
  await new Promise(setImmediate);
  assert.equal(sand.dataset.sandState, 'waiting-for-size');
  assert.equal(env.footer.hasAttribute('data-live'), false);
  assert.equal(env.draws.length, 0);
  sand.clientHeight = 600;
  env.resizes[0].callback();
  assert.equal(sand.dataset.sandState, 'drawing');
  assert.equal(sand.dataset.grains, String(Math.round(176 * 176 * .5 * sand.config.density)));
  assert.equal(env.footer.hasAttribute('data-live'), true);
  assert.ok(env.draws.some(count => count > 0));
  assert.equal(sand.canvas.width, 1200);
  assert.equal(sand.canvas.height, 600);
  assert.deepEqual(env.uniforms.uSize, [1200, 600]);
  assert.deepEqual(env.uniforms.uBox, [512, 360, 176, 176]);
  sand.disconnectedCallback();
});

test('footer drawing layers remain above backgrounds and below the text', () => {
  const postcss = require('postcss');
  const css = postcss.parse(read('src/app/footer.css'));
  const layers = new Map();
  css.walkRules(rule => rule.walkDecls('z-index', declaration => {
    for (const selector of rule.selectors) layers.set(selector.trim(), Number(declaration.value));
  }));
  assert.equal(layers.get('.portfolio-frame > main'), 0);
  assert.ok(layers.get('.portfolio-frame .ft') > layers.get('.portfolio-frame > main'));
  assert.ok(layers.get('.portfolio-frame .ft__scene') >= 0);
  assert.ok(layers.get('.portfolio-frame .ft__top') > layers.get('.portfolio-frame .ft__scene'));
  assert.ok(layers.get('.portfolio-frame .ft__edge') > layers.get('.portfolio-frame .ft__scene'));
});

test('the shell mounts page-specific smooth scrolling and isolates dialog scrolling', () => {
  const { PortfolioShell } = loadTS('src/components/portfolio/portfolio-shell.tsx');
  for (const page of ['home', 'work']) {
    const html = renderToStaticMarkup(React.createElement(PortfolioShell, { scrollPage: page }, React.createElement('main')));
    const nodes = walk(parseFragment(html));
    assert.ok(nodes.some(n => n.tagName === 'smooth-scroll' && attr(n, 'page') === page));
    assert.ok(nodes.filter(n => n.tagName === 'dialog').every(n => attr(n, 'data-lenis-prevent') === ''));
  }
  assert.match(read('src/app/(ar)/page.tsx'), /scrollPage="home"/);
  assert.match(read('src/components/portfolio/work-page.tsx'), /scrollPage="work"/);
  assert.match(read('src/app/portfolio-document.tsx'), /import "\.\/smooth-scroll\.css"/);
  assert.match(read('src/app/smooth-scroll.css'), /lenis-autoToggle/);
});

async function smoothScrollEnvironment(page = 'home') {
  let time = 0, nextId = 1;
  const frames = new Map(), definitions = new Map();
  class Target {
    listeners = new Map();
    addEventListener(name, callback) { if (!this.listeners.has(name)) this.listeners.set(name, new Set()); this.listeners.get(name).add(callback); }
    removeEventListener(name, callback) { this.listeners.get(name)?.delete(callback); }
    dispatchEvent(event) { this.listeners.get(event.type)?.forEach(callback => callback(event)); }
  }
  class Element extends Target {
    nodeType = 1; attrs = new Map(); style = { overflow: '' };
    clientWidth = 1200; clientHeight = 1000; scrollWidth = 1200; scrollHeight = 5000;
    classList = { values: new Set(), add(value) { this.values.add(value); }, remove(value) { this.values.delete(value); }, [Symbol.iterator]() { return this.values[Symbol.iterator](); } };
    getAttribute(name) { return this.attrs.get(name); }
    hasAttribute(name) { return this.attrs.has(name); }
    getBoundingClientRect() { return { top: 0, left: 0, bottom: 1000, height: 1000, width: 1200 }; }
  }
  class Window extends Target {
    innerWidth = 1200; innerHeight = 1000; scrollX = 0; scrollY = 0;
    scrollTo(value) { if (typeof value.top === 'number') this.scrollY = value.top; }
  }
  const window = new Window(), html = new Element();
  const document = { documentElement: html, readyState: 'complete' };
  const context = vm.createContext({
    window, document, Window, HTMLElement: Element,
    navigator: { userAgent: 'unit-test' },
    CustomEvent: class { constructor(type, options = {}) { this.type = type; this.detail = options.detail; } },
    ResizeObserver: class { observe() {} disconnect() {} },
    getComputedStyle: element => ({ 'overflow-y': element.style.overflow || 'visible' }),
    customElements: { get: name => definitions.get(name), define: (name, definition) => definitions.set(name, definition) },
    requestAnimationFrame: callback => { const id = nextId++; frames.set(id, callback); return id; },
    cancelAnimationFrame: id => frames.delete(id),
    setTimeout: () => nextId++, clearTimeout() {},
    addEventListener: window.addEventListener.bind(window),
  });
  const module = new vm.SourceTextModule(read('public/animations/smooth-scroll.js'), { context });
  await module.link(() => { throw Error('The supplied scroll module must be self contained'); });
  await module.evaluate();
  const Scroll = definitions.get('smooth-scroll');
  const element = new Scroll();
  element.attrs.set('page', page);
  element.connectedCallback();
  const advance = () => {
    time += 1000 / 60;
    const pending = [...frames];
    frames.clear();
    pending.forEach(([, callback]) => callback(time));
  };
  const settle = () => { let count = 0; while (frames.size && count++ < 180) advance(); assert.ok(count < 180, 'scroll frame loop must settle'); return count; };
  settle(); // Original module samples nine display frames on load.
  const wheel = deltaY => {
    const event = { type: 'wheel', deltaX: 0, deltaY, deltaMode: 0, ctrlKey: false, cancelable: true, composedPath: () => [html], preventDefault() { this.prevented = true; } };
    window.dispatchEvent(event);
    return event;
  };
  return { window, html, frames, element, advance, settle, wheel };
}

test('home uses the supplied 1.2-second scroll, exposes it to About, and stops its idle frame loop', async () => {
  const env = await smoothScrollEnvironment();
  const lenis = env.window.lenis;
  assert.equal(env.window.lenisVersion, '1.3.25');
  assert.equal(lenis.options.duration, 1.2);
  assert.equal(lenis.options.anchors, true);
  assert.equal(lenis.options.allowNestedScroll, true);
  assert.equal(lenis.options.autoToggle, true);
  assert.equal(lenis.options.autoRaf, false);
  assert.equal(env.frames.size, 0);
  assert.equal(env.wheel(240).prevented, true);
  assert.equal(env.frames.size, 1);
  env.advance();
  assert.ok(env.window.scrollY > 0 && env.window.scrollY < 240);
  env.settle();
  assert.equal(env.window.scrollY, 240);
  assert.equal(env.frames.size, 0);
  lenis.scrollTo(600, { programmatic: false }); // About's zoom/focus uses this same instance.
  assert.equal(env.frames.size, 1);
  env.settle();
  assert.equal(env.window.scrollY, 600);
  env.element.disconnectedCallback();
  assert.equal(env.window.lenis, undefined);
  assert.equal(env.frames.size, 0);
  assert.equal([...env.window.listeners.values()].reduce((sum, value) => sum + value.size, 0), 0);
});

test('root overflow changes pause smooth scrolling while a dialog is open', async () => {
  const env = await smoothScrollEnvironment();
  env.html.style.overflow = 'hidden';
  env.html.dispatchEvent({ type: 'transitionend', propertyName: 'overflow', target: env.html });
  assert.equal(env.window.lenis.isStopped, true);
  env.wheel(240);
  assert.equal(env.frames.size, 0);
  assert.equal(env.window.scrollY, 0);
  env.html.style.overflow = '';
  env.html.dispatchEvent({ type: 'transitionend', propertyName: 'overflow', target: env.html });
  assert.equal(env.window.lenis.isStopped, false);
  env.wheel(120);
  env.settle();
  assert.equal(env.window.scrollY, 120);
  env.element.disconnectedCallback();
});

test('work retains its slower profile and whole-pixel wheel targets', async () => {
  const home = await smoothScrollEnvironment('home');
  const work = await smoothScrollEnvironment('work');
  home.wheel(120.4);
  work.wheel(120.4);
  const homeFrames = home.settle();
  const workFrames = work.settle();
  assert.equal(home.window.scrollY, 120.4);
  assert.equal(work.window.scrollY, 120);
  assert.ok(workFrames > homeFrames);
  assert.equal(typeof home.window.lenis.scrollTo, 'function');
  assert.equal(work.window.lenis.scrollTo, undefined);
  home.element.disconnectedCallback();
  work.element.disconnectedCallback();
});

test('mobile work fallback advances with touch scrolling and restores the static grid for reduced motion', async () => {
  const target = () => {
    const handlers = new Map(), attrs = new Set(), properties = new Map();
    return {
      handlers, matches: false, attrs, style: { setProperty: (key, value) => properties.set(key, value), removeProperty: key => properties.delete(key) },
      addEventListener: (name, fn) => handlers.set(name, fn),
      removeEventListener: name => handlers.delete(name),
      setAttribute: name => attrs.add(name), removeAttribute: name => attrs.delete(name), hasAttribute: name => attrs.has(name),
      toggleAttribute: (name, on) => on ? attrs.add(name) : attrs.delete(name),
    };
  };
  const phone = target(), reduced = target(), win = Object.assign(target(), { innerHeight: 800 });
  phone.matches = true;
  const cards = Array.from({ length: 3 }, () => ({ ...target(), querySelector: () => null }));
  const section = target();
  let frame, observe, top = 0;
  section.querySelector = () => ({ clientHeight: 800 });
  section.querySelectorAll = selector => selector.endsWith('> li') ? cards : [];
  section.getBoundingClientRect = () => ({ top, bottom: top + 2400, height: 2400 });
  const module = new vm.SourceTextModule(read('public/animations/work-reel-fallback.js'), { context: vm.createContext({
    window: win, requestAnimationFrame: fn => { frame = fn; return 1; }, cancelAnimationFrame() {},
    MutationObserver: class { constructor(fn) { observe = fn; } observe() {} disconnect() {} },
  }) });
  await module.link(() => {});
  await module.evaluate();
  const dispose = module.namespace.enableMobileWorkReel(section, phone, reduced);
  assert.equal(section.hasAttribute('data-mobile-reel'), false, 'Existing WebGL scene stays in control');
  section.setAttribute('data-static');
  observe();
  assert.equal(section.hasAttribute('data-mobile-reel'), true);
  assert.equal(cards[0].hasAttribute('data-reel-current'), true);
  top = -1600;
  win.handlers.get('scroll')();
  frame();
  assert.equal(cards[2].hasAttribute('data-reel-current'), true);
  top = -800;
  win.handlers.get('scroll')();
  frame();
  assert.equal(cards[1].hasAttribute('data-reel-current'), true);
  reduced.matches = true;
  reduced.handlers.get('change')();
  assert.equal(section.hasAttribute('data-mobile-reel'), false);
  assert.ok(cards.every(card => !card.hasAttribute('data-reel-current')));
  dispose();
});

test('English portfolio links, direction and gallery copy stay in the chosen locale', () => {
  const { PortfolioLocaleProvider } = loadTS('src/i18n/portfolio-locale.tsx');
  const { PortfolioShell } = loadTS('src/components/portfolio/portfolio-shell.tsx');
  const { WorkGallery } = loadTS('src/components/portfolio/work-gallery.tsx');
  const { About } = loadTS('src/components/portfolio/about.tsx');
  const html = renderToStaticMarkup(React.createElement(PortfolioLocaleProvider, { locale: 'en', pathname: '/en/work' },
    React.createElement(PortfolioShell, null, React.createElement(WorkGallery), React.createElement(About))));
  const nodes = walk(parseFragment(html));
  assert.ok(nodes.some(n => n.tagName === 'footer' && attr(n, 'dir') === 'ltr'));
  assert.ok(nodes.some(n => attr(n, 'id') === 'about' && attr(n, 'dir') === 'ltr'));
  assert.ok(nodes.some(n => n.tagName === 'a' && attr(n, 'href') === '/work' && attr(n, 'hreflang') === 'ar'));
  assert.ok(nodes.some(n => n.tagName === 'a' && attr(n, 'href') === '/en/cv'));
  assert.match(html, /Selected work/);
  assert.match(html, /How I work/);
  assert.match(html, /About Osama/);
});

test('locale links preserve the destination when changing language', () => {
  const { localizedPath } = loadTS('src/i18n/routing.ts');
  assert.equal(localizedPath('/en/work?sort=name#gallery', 'ar'), '/work?sort=name#gallery');
  assert.equal(localizedPath('/work?sort=name#gallery', 'en'), '/en/work?sort=name#gallery');
  assert.equal(localizedPath('/en', 'ar'), '/');
  assert.equal(localizedPath('/', 'en'), '/en');
});
