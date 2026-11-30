const clamp = (value, min, max) => Math.min(max, Math.max(min, value));

// The DOM reel uses the same project order and normal page scrolling on phones
// where the WebGL scene could not initialize or lost its context.
export function enableMobileWorkReel(section, phone, reducedMotion) {
    const frame = section.querySelector('[data-cg="frame"]');
    const cards = [...section.querySelectorAll('[data-cg="poster"] > li')];
    if (!frame || cards.length < 2) return () => {};

    const links = cards.map(card => card.querySelector('a'));
    let animating = false;
    let pending = 0;
    let active = -1;

    const draw = () => {
        pending = 0;
        if (!animating) return;
        const rect = section.getBoundingClientRect();
        const height = frame.clientHeight;
        if (!height || rect.bottom < 0 || rect.top > window.innerHeight) return;
        const travel = Math.max(1, rect.height - height);
        const progress = clamp(-rect.top / travel, 0, 1) * (cards.length - 1);
        const current = Math.round(progress);
        cards.forEach((card, index) => {
            const offset = index - progress;
            const distance = Math.abs(offset);
            const spread = clamp(offset, -2.5, 2.5);
            card.style.setProperty('--reel-x', spread * 16 + '%');
            card.style.setProperty('--reel-y', distance * 12 + 'px');
            card.style.setProperty('--reel-angle', spread * -12 + 'deg');
            card.style.setProperty('--reel-depth', Math.max(-240, distance * -96) + 'px');
            card.style.setProperty('--reel-opacity', clamp(1.45 - distance * .55, 0, 1));
            card.style.setProperty('--reel-layer', 100 - Math.round(distance * 20));
            if (active !== current) {
                card.toggleAttribute('data-reel-current', index === current);
            }
        });
        active = current;
    };
    const queue = () => { if (animating && !pending) pending = requestAnimationFrame(draw); };
    function reset() {
        cancelAnimationFrame(pending);
        pending = 0;
        active = -1;
        section.removeAttribute('data-mobile-reel');
        section.style.removeProperty('--mobile-reel-span');
        cards.forEach(card => {
            card.removeAttribute('data-reel-current');
            for (const name of ['x', 'y', 'angle', 'depth', 'opacity', 'layer']) card.style.removeProperty('--reel-' + name);
        });
    }
    const sync = () => {
        const enabled = phone.matches && !reducedMotion.matches && section.hasAttribute('data-static');
        if (animating === enabled) return;
        animating = enabled;
        if (!enabled) { reset(); return; }
        section.style.setProperty('--mobile-reel-span', String((cards.length - 1) * .68 + 1));
        for (const image of section.querySelectorAll('[data-cg="poster"] img[data-src]')) {
            image.src = image.dataset.src;
            if (image.dataset.srcset) image.srcset = image.dataset.srcset;
            image.removeAttribute('data-src');
            image.removeAttribute('data-srcset');
        }
        section.setAttribute('data-mobile-reel', '');
        draw();
    };
    const focusCard = event => {
        if (!animating) return;
        const index = links.indexOf(event.target);
        if (index < 0 || index === active) return;
        const rect = section.getBoundingClientRect();
        const travel = Math.max(1, rect.height - frame.clientHeight);
        window.scrollTo({ top: window.scrollY + rect.top + travel * index / (cards.length - 1), behavior: 'instant' });
        queue();
    };
    const observer = new MutationObserver(sync);
    observer.observe(section, { attributes: true, attributeFilter: ['data-static'] });
    phone.addEventListener('change', sync);
    reducedMotion.addEventListener('change', sync);
    section.addEventListener('focusin', focusCard);
    window.addEventListener('scroll', queue, { passive: true });
    window.addEventListener('resize', queue);
    sync();
    return () => {
        observer.disconnect();
        section.removeEventListener('focusin', focusCard);
        phone.removeEventListener('change', sync);
        reducedMotion.removeEventListener('change', sync);
        window.removeEventListener('scroll', queue);
        window.removeEventListener('resize', queue);
        if (animating) reset();
    };
}
