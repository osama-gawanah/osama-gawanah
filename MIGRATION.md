# Local Next.js portfolio

The home page is implemented with local React components. It does not request section markup, styles, configuration, or media from the reference site. All reference API routes, proxy rewrites, downloaded HTML snapshots, and runtime extraction code have been removed.

## Edit the portfolio

- src/data/owner.json: Osama Gawanah's profile, contact details, experience, education, and projects, migrated from the repository's existing resume.
- src/data/portfolio.ts: Arabic copy, selected projects, skills, branding, and hero settings.
- src/data/work-motion.json: responsive gallery geometry, materials, spring physics, and scroll timing.
- src/components/portfolio/: React markup for the hero, work gallery, about section, navigation menu and footer.
- src/lib/portfolio/work-config.ts: combines local content with motion settings.
- src/lib/portfolio/cv-markup.ts: local inert template cloned by the interactive CV scene.
- src/app/portfolio.css and src/app/scene.css: local styling, responsive layout, and animation presentation.
- public/animations/: self-contained browser animation modules and their local runtime dependencies. The gallery uses WebGL mesh deformation, spring motion, and scroll progress. The About scene uses a local isolated React runtime. All imports resolve locally; the circular About/scene imports use the same canonical paths.
- public/animations/footer-native.js: supplied footer implementation using local gpu.js. Original edge blending, entry threshold, 2.4-second gravity simulation, spring return, pointer interaction, and offscreen pause are retained. The markup lives in site-footer.tsx, styling in footer.css, and the particle source is the approved full-name Arabic logo. Canvas layers use explicit non-negative stacking above the background and below content. The static mark is hidden only after a sized canvas draws a nonzero particle set. The edge rechecks adjacency after layout changes. Runtime data-edge-state and data-sand-state attributes distinguish initialization, geometry, and color-bridge failures.
- public/animations/smooth-scroll.js: supplied self-contained Lenis 1.3.25 bundle and reference page driver. Home retains duration 1.2, anchors, nested scroll, overflow auto-toggle, demand-driven RAF, and window.lenis for the About scene. Work retains the reference duration 1.6 profile. The custom element is rendered through smooth-scroll.tsx and uses the original smooth-scroll.css. The menu dialog opts out of page smoothing and locks root overflow.
- public/fonts/: local font assets.
- public/images/: enhanced portrait, approved Arabic logo, and browser/Apple icons.

The animation behavior was migrated from the reference implementation and adapted locally; it is no longer fetched or proxied from that site. Browser requests for the application's own JS, CSS, fonts, and images are normal static asset loading.

The gallery shows six selected screenshot projects. The /work page lists all projects. The /cv page uses Osama's actual experience and education and supports Print / Save PDF. The outro is an own introduction, not a borrowed testimonial. Contact buttons link directly to the owner's WhatsApp. Email and LinkedIn remain available as direct links. The message form and call-booking dialog have been removed.

Page links intentionally use document navigation so the isolated scene module's global observers do not survive a route transition. In development, reload the page after changing browser animation modules.

## Run and verify

npm run dev
npm run test:portfolio
npm run build

The portfolio tests verify server-rendered section content, own identity and assets, responsive motion settings, complete local ES-module linking (including the circular dependency), and absence of a runtime reference service.

A separate build output can be selected with PORTFOLIO_VERIFY_DIR and PORTFOLIO_VERIFY_TSCONFIG, so checks do not overwrite a running development server's .next directory.

Visual browser verification was unavailable in this environment. Static rendering, asset checks, module linking, and the optimized build are the verification available here.

The footer edge is enlarged to 260px on desktop and 144px on phones. The navbar is hidden while the pixel edge is in the viewport or the dark footer is active, and returns after leaving that region. Compact responsive top padding, a smaller mark, and shorter mark spacing keep the footer content connected to the pixel edge. The content stage sits above the decorative edge so letters and the logo remain clear.

The pixel edge remains sticky at the top of the viewport until the footer ends. Balanced negative margins preserve the original About/footer seam and footer height; flow-root prevents margin collapse. Its canvas paints both section backgrounds before the pixel cells, so the upper surface remains visible after the About section scrolls offscreen.

Pixel cells are 12px on desktop and phones, with denser scattering, a wider transition band, and more visible glyphs. Foreground fragments receive a subtle 8% lift toward the footer ink color while the upper/lower base surfaces retain the section backgrounds. The base color is set first as a fallback for canvas color parsers without color-mix support.

The active pixel bridge uses a stable theme surface (--paper) above a black footer, rather than sampling two independent background transitions. About and footer can temporarily share a black background during scrolling; that intermediate state no longer clears the canvas. The adjoining footer shares the same palette, and the edge paints immediately when entering its observer region. A regression test exercises matching-color handoffs in both scroll directions.

Navbar visibility retains its state during duplicate scroll positions and small direction reversals from smooth scrolling. It hides after 12px of downward travel beyond 100px, reappears after 24px upward or near the top, and cancels pending frames on cleanup. Hidden navigation moves an extra 16px beyond its full height and fades out to prevent fractional-pixel edges; keyboard focus can still reveal it.

The approved orange-red Arabic logo is stored at public/images/osama-logo.png (512px) and shared by the navbar, hover state, footer brand, and sand animation. Browser icons use osama-icon.png (192px), apple-touch-icon.png (180px), and a multi-size src/app/favicon.ico (32/48/256px). These are resized local copies of the supplied artwork with transparency preserved. The original PNG remains in public. Arabic branding uses the supplied name spelling.

Tailwind migration, section 1: navbar layout, responsive sizing, typography, button appearance, logo hover, and scroll-hide styles now use utilities in portfolio-navigation.tsx. The portfolio-nav and site-nav classes remain as animation hooks; section-owned theme variables and footer visibility rules remain with their sections until those sections are migrated. Next section: hero.

Tailwind migration, section 2: Hero layout, typography, staggered entry, accounts, buttons, gradient masks, fallback, and responsive ASCII canvas framing now use utilities in hero.tsx. Entry keyframes live in tailwind.config.ts. The hc, hc__title, hc__line, hc__word, and canvas hooks remain available to the existing renderer; its WebGL and font-fitting behavior is unchanged. Next section: work gallery.

Tailwind migration, section 3: the work gallery and project grid now use static utilities in work-styles.ts and work-gallery.tsx. Custom work-static, work-pending, work-focus, fine-pointer, and coarse-pointer variants preserve WebGL fallback, reduced motion, keyboard focus, phone timing, and pointer captions. Existing cg/data-cg hooks and browser animation modules are unchanged. Noise masks are extracted local SVG texture assets. Legacy cg and project-grid rules are removed. Next section: About.
The coil-gallery custom element uses its actual class attribute so Tailwind container utilities are applied by the browser; the server-rendered test checks this binding.

English locale: Arabic uses the existing URLs. English uses /en, /en/work, /en/cv and /en/blog. Separate Arabic and English layouts select the locale before rendering, and the language link performs a document navigation so the existing animation modules reinitialize. UI strings live in src/i18n/messages.ts; standalone scenes use public/animations/scene-locale.js. The CV document and existing blog posts remain in their original English. Installing next-intl is pending npm registry access; this implementation has no unresolved dependency.
