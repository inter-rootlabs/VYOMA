/* ========================================
   VYOMA - Motion layer
   Loaded after main.js on every page.
   ======================================== */
(function () {
    'use strict';

    const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const finePointer = window.matchMedia('(hover: hover) and (pointer: fine)').matches;
    const body = document.body;

    const safeSession = {
        get(k) { try { return sessionStorage.getItem(k); } catch (e) { return null; } },
        set(k, v) { try { sessionStorage.setItem(k, v); } catch (e) { /* ignore */ } }
    };

    /* ---------- Preloader (first page view of the session only) ---------- */
    function initPreloader() {
        if (reduceMotion || safeSession.get('vyoma-intro')) {
            body.classList.add('page-enter');
            return Promise.resolve();
        }
        safeSession.set('vyoma-intro', '1');
        const heroSvg = document.querySelector('.hero-logo svg') || document.querySelector('.logo-mark');
        const pre = document.createElement('div');
        pre.className = 'preloader';
        pre.setAttribute('aria-hidden', 'true');
        // Re-use the inline logo markup so the building animation plays here too
        const markup = heroSvg ? heroSvg.outerHTML.replace(/id="vy[A-Za-z]+Grad"/, 'id="vyPreGrad"').replace(/url\(#vy[A-Za-z]+Grad\)/, 'url(#vyPreGrad)').replace(/class="logo-mark"/, 'class="logo-mark-full"') : '';
        pre.innerHTML = markup +
            '<div class="preloader-word"><span>V</span><span>Y</span><span>O</span><span>M</span><span>&#923;</span></div>' +
            '<div class="preloader-bar"></div>';
        body.appendChild(pre);
        body.style.overflow = 'hidden';
        return new Promise(resolve => {
            const finish = () => {
                pre.classList.add('done');
                body.style.overflow = '';
                setTimeout(() => pre.remove(), 1000);
                resolve();
            };
            setTimeout(finish, 1900);
        });
    }

    /* ---------- Page transition curtain on internal links ---------- */
    function initPageTransitions() {
        if (reduceMotion) return;
        const curtain = document.createElement('div');
        curtain.className = 'page-curtain';
        body.appendChild(curtain);

        document.addEventListener('click', e => {
            const a = e.target.closest('a[href]');
            if (!a || e.defaultPrevented || e.metaKey || e.ctrlKey || e.shiftKey || e.button !== 0) return;
            const href = a.getAttribute('href');
            if (!href || href.startsWith('#') || a.target === '_blank' || /^(tel:|mailto:|https?:|javascript:)/i.test(href)) return;
            if (!/\.html(\?|#|$)/.test(href)) return;
            e.preventDefault();
            curtain.classList.add('leaving');
            setTimeout(() => { window.location.href = href; }, 520);
        });
        // Back/forward cache: make sure the curtain is lifted again
        window.addEventListener('pageshow', ev => { if (ev.persisted) curtain.classList.remove('leaving'); });
    }

    /* ---------- Split text into words for masked rise ---------- */
    function splitWords(el) {
        if (!el || el.classList.contains('split-ready')) return;
        let i = 0;
        const walk = node => {
            Array.from(node.childNodes).forEach(child => {
                if (child.nodeType === 3) {
                    const frag = document.createDocumentFragment();
                    child.textContent.split(/(\s+)/).forEach(part => {
                        if (!part) return;
                        if (/^\s+$/.test(part)) { frag.appendChild(document.createTextNode(part)); return; }
                        const outer = document.createElement('span');
                        outer.className = 'split-word';
                        const inner = document.createElement('span');
                        inner.textContent = part;
                        inner.style.setProperty('--i', i++);
                        outer.appendChild(inner);
                        frag.appendChild(outer);
                    });
                    node.replaceChild(frag, child);
                } else if (child.nodeType === 1 && child.tagName !== 'BR') {
                    // Gradient text needs the clip on the inner span, so recurse
                    walk(child);
                }
            });
        };
        walk(el);
        // Inner spans of gradient text must inherit the gradient clip
        el.querySelectorAll('.text-gradient .split-word > span').forEach(s => s.classList.add('text-gradient'));
        el.classList.add('split-ready');
    }

    /* ---------- Hero intro ---------- */
    function initHero(introDone) {
        const hero = document.querySelector('.hero');
        if (!hero) return;
        const title = hero.querySelector('.hero-title');
        if (title && !reduceMotion) {
            splitWords(title);
            introDone.then(() => {
                title.querySelectorAll('.split-word > span').forEach(s => {
                    s.style.setProperty('--split-base', '0.35s');
                    s.classList.add('go');
                });
            });
        }

        if (reduceMotion) return;

        // Mouse-follow glow
        const glow = document.createElement('div');
        glow.className = 'hero-glow';
        hero.appendChild(glow);

        const bg = hero.querySelector('.hero-bg');
        if (finePointer) {
            hero.addEventListener('mousemove', e => {
                const r = hero.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width;
                const py = (e.clientY - r.top) / r.height;
                glow.style.left = px * 100 + '%';
                glow.style.top = py * 100 + '%';
                if (bg) bg.style.translate = `${(px - 0.5) * -24}px ${(py - 0.5) * -16}px`;
            });
        }

        // Gold dust particles
        const canvas = document.createElement('canvas');
        canvas.className = 'hero-particles';
        hero.insertBefore(canvas, hero.querySelector('.hero-content'));
        const ctx = canvas.getContext('2d');
        let w, h, dpr, parts = [], running = true;
        const resize = () => {
            dpr = Math.min(window.devicePixelRatio || 1, 2);
            w = canvas.width = hero.offsetWidth * dpr;
            h = canvas.height = hero.offsetHeight * dpr;
            canvas.style.width = hero.offsetWidth + 'px';
            canvas.style.height = hero.offsetHeight + 'px';
            const count = Math.round(Math.min(70, hero.offsetWidth / 20));
            parts = Array.from({ length: count }, () => ({
                x: Math.random() * w,
                y: Math.random() * h,
                r: (Math.random() * 1.4 + 0.3) * dpr,
                vy: -(Math.random() * 0.25 + 0.05) * dpr,
                vx: (Math.random() - 0.5) * 0.15 * dpr,
                a: Math.random() * 0.6 + 0.1,
                t: Math.random() * Math.PI * 2
            }));
        };
        resize();
        window.addEventListener('resize', resize);
        new IntersectionObserver(([en]) => { running = en.isIntersecting; if (running) tick(); }).observe(hero);
        function tick() {
            if (!running) return;
            ctx.clearRect(0, 0, w, h);
            parts.forEach(p => {
                p.x += p.vx; p.y += p.vy; p.t += 0.02;
                if (p.y < -10) { p.y = h + 10; p.x = Math.random() * w; }
                ctx.beginPath();
                ctx.arc(p.x, p.y, p.r, 0, Math.PI * 2);
                ctx.fillStyle = `rgba(232, 200, 120, ${p.a * (0.6 + 0.4 * Math.sin(p.t))})`;
                ctx.fill();
            });
            requestAnimationFrame(tick);
        }
    }

    /* ---------- Scroll reveal ---------- */
    const REVEAL_RULES = [
        ['.page-header h1', 'split'],
        ['.page-header p', 'blur'],
        ['.section-title', 'split'],
        ['.section-subtitle', 'blur'],
        ['.cta-title', 'split'],
        ['.cta-subtitle, .cta-buttons', 'up'],
        ['.gold-divider', 'divider'],
        ['.stat-item', 'up', true],
        ['.property-card', 'up', true],
        ['.property-image, .article-image', 'clip'],
        ['.development-image', 'clip-left'],
        ['.development-content > *', 'right', true],
        ['.config-item', 'left', true],
        ['.why-card', 'scale', true],
        ['.article-card, .video-card, .agent-card', 'up', true],
        ['.timeline-item', 'left', true],
        ['.contact-item', 'left', true],
        ['.form-group, .form-submit', 'up', true],
        ['.map-container', 'clip'],
        ['.footer-grid > *', 'up', true],
        ['.footer-bottom', 'up'],
        ['.filters-bar, .breadcrumb', 'down'],
        ['.content-section h2, .content-section h3:not(.property-title):not(.why-title)', 'up']
    ];

    let revealObserver;

    function tagReveals(root) {
        REVEAL_RULES.forEach(([sel, type, stagger]) => {
            root.querySelectorAll(sel).forEach(el => {
                if (el.dataset.revealDone || el.closest('.hero') || el.closest('.navbar') || el.closest('.mobile-menu')) return;
                el.dataset.revealDone = '1';
                if (type === 'split') {
                    splitWords(el);
                    el.classList.add('reveal-split');
                } else if (type === 'divider') {
                    el.classList.add('reveal');
                } else {
                    el.classList.add('reveal');
                    // On phones, sideways slides become vertical ones
                    el.dataset.reveal = (window.innerWidth < 768 && /^(left|right|clip-left)$/.test(type)) ? (type === 'clip-left' ? 'clip' : 'up') : type;
                }
                if (stagger && el.parentElement) {
                    const sibs = Array.from(el.parentElement.children).filter(c => c.matches(sel));
                    el.style.setProperty('--reveal-delay', (Math.max(0, sibs.indexOf(el)) % 6) * 0.1 + 's');
                }
                revealObserver.observe(el);
            });
        });
    }

    function initReveal() {
        if (reduceMotion || !('IntersectionObserver' in window)) return;
        revealObserver = new IntersectionObserver(entries => {
            entries.forEach(en => {
                if (!en.isIntersecting) return;
                en.target.classList.add('in');
                revealObserver.unobserve(en.target);
            });
        }, { threshold: 0.08, rootMargin: '0px 0px -40px 0px' });
        tagReveals(document);

        // Elements at the very bottom of the page may never cross the trigger line
        window.addEventListener('scroll', () => {
            if (window.innerHeight + window.scrollY >= document.documentElement.scrollHeight - 4) {
                document.querySelectorAll('.reveal:not(.in), .reveal-split:not(.in)').forEach(el => {
                    if (el.getBoundingClientRect().top < window.innerHeight) el.classList.add('in');
                });
            }
        }, { passive: true });

        // Cards rendered later (properties page filters, property detail) get revealed too
        new MutationObserver(muts => {
            muts.forEach(m => m.addedNodes.forEach(n => {
                if (n.nodeType === 1) { tagReveals(n.parentElement || document); initTilt(n.parentElement || document); }
            }));
        }).observe(document.querySelector('main') || body, { childList: true, subtree: true });
    }

    /* ---------- Animated counters ---------- */
    function initCounters() {
        const els = document.querySelectorAll('.stat-value');
        if (!els.length) return;
        const animate = el => {
            const raw = el.textContent.trim();
            const m = raw.match(/^([^\d]*)([\d,.]+)(.*)$/);
            if (!m) return;
            const target = parseFloat(m[2].replace(/,/g, ''));
            const useComma = m[2].includes(',');
            const dur = 2000, start = performance.now();
            const fmt = v => (useComma ? Math.round(v).toLocaleString('en-IN') : Math.round(v));
            const step = now => {
                const t = Math.min(1, (now - start) / dur);
                const eased = 1 - Math.pow(1 - t, 4);
                el.textContent = m[1] + fmt(target * eased) + m[3];
                if (t < 1) requestAnimationFrame(step); else el.textContent = raw;
            };
            requestAnimationFrame(step);
        };
        if (reduceMotion) return;
        const io = new IntersectionObserver(entries => {
            entries.forEach(en => { if (en.isIntersecting) { animate(en.target); io.unobserve(en.target); } });
        }, { threshold: 0.6 });
        els.forEach(el => io.observe(el));
    }

    /* ---------- Scroll parallax ---------- */
    function initParallax() {
        if (reduceMotion) return;
        const heroBg = document.querySelector('.hero-bg');
        const devImgs = document.querySelectorAll('.development-image img');
        let ticking = false;
        const update = () => {
            const y = window.scrollY;
            if (heroBg && y < window.innerHeight * 1.2) heroBg.style.transform = `translate3d(0, ${y * 0.35}px, 0) scale(1.08)`;
            devImgs.forEach(img => {
                const r = img.parentElement.getBoundingClientRect();
                if (r.bottom < 0 || r.top > window.innerHeight) return;
                const p = (r.top + r.height / 2 - window.innerHeight / 2) / window.innerHeight;
                img.style.objectPosition = `center ${50 + p * 20}%`;
            });
            ticking = false;
        };
        window.addEventListener('scroll', () => { if (!ticking) { requestAnimationFrame(update); ticking = true; } }, { passive: true });
        if (heroBg) heroBg.style.animation = 'none'; // scroll parallax replaces the slow zoom loop
        update();
    }

    /* ---------- 3D tilt + glare on property cards ---------- */
    function initTilt(root) {
        if (reduceMotion || !finePointer) return;
        (root || document).querySelectorAll('.property-card').forEach(card => {
            if (card.dataset.tilt) return;
            card.dataset.tilt = '1';
            const glare = document.createElement('div');
            glare.className = 'card-glare';
            card.appendChild(glare);
            card.addEventListener('mousemove', e => {
                const r = card.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width;
                const py = (e.clientY - r.top) / r.height;
                card.classList.add('tilting');
                card.style.transform = `perspective(900px) rotateX(${(0.5 - py) * 8}deg) rotateY(${(px - 0.5) * 10}deg) translateY(-6px)`;
                card.style.setProperty('--gx', px * 100 + '%');
                card.style.setProperty('--gy', py * 100 + '%');
            });
            card.addEventListener('mouseleave', () => {
                card.classList.remove('tilting');
                card.style.transform = '';
            });
        });
    }

    /* ---------- Magnetic buttons ---------- */
    function initMagnetic() {
        if (reduceMotion || !finePointer) return;
        document.querySelectorAll('.btn-primary, .btn-outline, .nav-cta, .nav-call, .search-button, .floating-whatsapp, .floating-call').forEach(btn => {
            btn.classList.add('magnetic');
            btn.addEventListener('mousemove', e => {
                const r = btn.getBoundingClientRect();
                const x = e.clientX - r.left - r.width / 2;
                const y = e.clientY - r.top - r.height / 2;
                btn.style.translate = `${x * 0.22}px ${y * 0.3}px`;
            });
            btn.addEventListener('mouseleave', () => { btn.style.translate = ''; });
        });
    }

    /* ---------- Click ripple ---------- */
    function initRipple() {
        if (reduceMotion) return;
        document.addEventListener('click', e => {
            const btn = e.target.closest('.btn-primary, .btn-outline, .search-button, .form-submit, .search-tab');
            if (!btn) return;
            const r = btn.getBoundingClientRect();
            const size = Math.max(r.width, r.height);
            const s = document.createElement('span');
            s.className = 'ripple';
            s.style.width = s.style.height = size + 'px';
            s.style.left = e.clientX - r.left - size / 2 + 'px';
            s.style.top = e.clientY - r.top - size / 2 + 'px';
            if (getComputedStyle(btn).position === 'static') btn.style.position = 'relative';
            btn.style.overflow = 'hidden';
            btn.appendChild(s);
            setTimeout(() => s.remove(), 700);
        });
    }

    /* ---------- Back-to-top with scroll progress ring ---------- */
    function initToTop() {
        const btn = document.createElement('button');
        btn.className = 'to-top';
        btn.setAttribute('aria-label', 'Back to top');
        btn.innerHTML = '<svg class="ring" viewBox="0 0 48 48"><circle class="ring-bg" cx="24" cy="24" r="22"/><circle class="ring-fg" cx="24" cy="24" r="22"/></svg>' +
            '<svg class="arrow" width="16" height="16" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.8"><path d="M12 19V5M6 11l6-6 6 6"/></svg>';
        body.appendChild(btn);
        btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' }));
        const update = () => {
            const max = document.documentElement.scrollHeight - window.innerHeight;
            const p = max > 0 ? window.scrollY / max : 0;
            btn.style.setProperty('--scroll-progress', p.toFixed(4));
            btn.classList.toggle('visible', window.scrollY > 600);
        };
        window.addEventListener('scroll', update, { passive: true });
        update();
    }

    /* ---------- Boot ---------- */
    const introDone = initPreloader();
    initPageTransitions();
    initHero(introDone);
    initReveal();
    initCounters();
    initParallax();
    initTilt(document);
    initMagnetic();
    initRipple();
    initToTop();
    body.classList.remove('is-loading');
})();
