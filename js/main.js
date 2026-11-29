/* ========================================
   VYOMA - Luxury Real Estate
   Main JavaScript
   ======================================== */

// ========== DOM Elements ==========
const navbar = document.getElementById('navbar');
const mobileMenuToggle = document.getElementById('mobileMenuToggle');
const mobileMenu = document.getElementById('mobileMenu');
const cursor = document.querySelector('.cursor');
const cursorDot = document.querySelector('.cursor-dot');
const scrollTopBtn = document.querySelector('.scroll-top');

// ========== Navbar: glass on scroll, hide on scroll-down, progress line ==========
let lastScrollY = window.scrollY;

function handleNavbarScroll() {
    if (!navbar) return;
    const y = window.scrollY;
    navbar.classList.toggle('scrolled', y > 40);

    // Hide when scrolling down past the hero, reveal when scrolling up
    const menuOpen = mobileMenu && mobileMenu.classList.contains('active');
    if (!menuOpen && y > 400 && y > lastScrollY + 4) {
        navbar.classList.add('nav-hidden');
    } else if (y < lastScrollY - 4 || y <= 400) {
        navbar.classList.remove('nav-hidden');
    }
    lastScrollY = y;

    const max = document.documentElement.scrollHeight - window.innerHeight;
    navbar.style.setProperty('--scroll-progress', max > 0 ? (y / max).toFixed(4) : 0);
}

window.addEventListener('scroll', handleNavbarScroll, { passive: true });

// Stop the entrance animation once it has played so hover/hide effects work
if (navbar) {
    setTimeout(() => navbar.classList.add('nav-ready'), 1800);
}

// ========== Sliding hover pill behind nav links ==========
(function initNavIndicator() {
    const list = document.querySelector('.nav-links');
    const pill = list && list.querySelector('.nav-indicator');
    if (!pill) return;
    list.querySelectorAll('a').forEach(link => {
        link.addEventListener('mouseenter', () => {
            const lr = link.getBoundingClientRect();
            const ur = list.getBoundingClientRect();
            pill.style.width = lr.width + 'px';
            pill.style.transform = `translateX(${lr.left - ur.left - list.clientLeft}px)`;
            list.classList.add('has-hover');
        });
    });
    list.addEventListener('mouseleave', () => list.classList.remove('has-hover'));
})();

// ========== Mobile Menu ==========
function setMobileMenu(open) {
    mobileMenuToggle.classList.toggle('active', open);
    mobileMenu.classList.toggle('active', open);
    mobileMenuToggle.setAttribute('aria-expanded', open);
    mobileMenuToggle.setAttribute('aria-label', open ? 'Close menu' : 'Open menu');
    document.body.style.overflow = open ? 'hidden' : '';
    if (open) navbar.classList.remove('nav-hidden');
}

function toggleMobileMenu() {
    setMobileMenu(!mobileMenu.classList.contains('active'));
}

if (mobileMenuToggle && mobileMenu) {
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
    document.querySelectorAll('.mobile-nav-links a, .mobile-menu-footer a').forEach(link => {
        link.addEventListener('click', () => setMobileMenu(false));
    });
    document.addEventListener('keydown', e => {
        if (e.key === 'Escape' && mobileMenu.classList.contains('active')) setMobileMenu(false);
    });
}

// ========== Custom Cursor ==========
let cursorStarted = false;
function initCustomCursor() {
    if (!cursor || !cursorDot || cursorStarted) return;
    cursorStarted = true;

    // Only show on devices with fine pointer (mouse)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        cursor.style.display = 'block';
        cursorDot.style.display = 'block';

        let mx = 0, my = 0, cx = 0, cy = 0;
        document.addEventListener('mousemove', (e) => {
            mx = e.clientX;
            my = e.clientY;
            cursorDot.style.left = mx - 2 + 'px';
            cursorDot.style.top = my - 2 + 'px';
        });
        (function follow() {
            cx += (mx - cx) * 0.18;
            cy += (my - cy) * 0.18;
            cursor.style.left = cx - 10 + 'px';
            cursor.style.top = cy - 10 + 'px';
            requestAnimationFrame(follow);
        })();

        // Add hover effect to interactive elements
        // Delegated so dynamically rendered cards get the effect too
        const hoverSel = 'a, button, input, select, textarea, .property-card, .video-card, .article-card';
        document.addEventListener('mouseover', e => {
            if (e.target.closest(hoverSel)) cursor.classList.add('hover');
        });
        document.addEventListener('mouseout', e => {
            if (e.target.closest(hoverSel) && !(e.relatedTarget && e.relatedTarget.closest && e.relatedTarget.closest(hoverSel))) cursor.classList.remove('hover');
        });
    }
}

initCustomCursor();

// ========== Search Tabs ==========
document.querySelectorAll('.search-tab').forEach(tab => {
    tab.addEventListener('click', function() {
        document.querySelectorAll('.search-tab').forEach(t => t.classList.remove('active'));
        this.classList.add('active');
    });
});

// ========== Search Handler ==========
function handleSearch() {
    const location = document.getElementById('searchLocation')?.value || '';
    const propertyType = document.getElementById('propertyType')?.value || '';
    const budget = document.getElementById('budget')?.value || '';
    const searchType = document.querySelector('.search-tab.active')?.dataset.type || 'buy';

    // Build query parameters
    const params = new URLSearchParams();
    if (location) params.set('location', location);
    if (propertyType) params.set('type', propertyType);
    if (budget) params.set('budget', budget);
    if (searchType && searchType !== 'buy') params.set('searchType', searchType);

    // Redirect to properties page
    window.location.href = `properties.html?${params.toString()}`;
}

// Make handleSearch globally accessible
window.handleSearch = handleSearch;

// ========== Newsletter Form ==========
function handleNewsletterSubmit(event) {
    event.preventDefault();
    const email = event.target.querySelector('input[type="email"]').value;

    // Here you would typically send this to your backend
    alert('Thank you for subscribing! We will keep you updated.');

    event.target.reset();
}

window.handleNewsletterSubmit = handleNewsletterSubmit;

// ========== Smooth Scroll ==========
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
    anchor.addEventListener('click', function(e) {
        const href = this.getAttribute('href');
        if (href === '#') return;

        e.preventDefault();
        const target = document.querySelector(href);
        if (target) {
            target.scrollIntoView({
                behavior: 'smooth',
                block: 'start'
            });
        }
    });
});

// ========== Scroll to Top Button ==========
function handleScrollTop() {
    if (scrollTopBtn) {
        if (window.scrollY > 500) {
            scrollTopBtn.classList.add('visible');
        } else {
            scrollTopBtn.classList.remove('visible');
        }
    }
}

window.addEventListener('scroll', handleScrollTop);

if (scrollTopBtn) {
    scrollTopBtn.addEventListener('click', () => {
        window.scrollTo({
            top: 0,
            behavior: 'smooth'
        });
    });
}

// Scroll-reveal animations live in js/animations.js

// ========== Favorite Button Toggle ==========
document.querySelectorAll('.property-favorite').forEach(btn => {
    btn.addEventListener('click', function(e) {
        e.preventDefault();
        this.classList.toggle('active');
        const svg = this.querySelector('svg');
        if (this.classList.contains('active')) {
            svg.setAttribute('fill', 'currentColor');
            this.style.color = '#D4AF37';
        } else {
            svg.setAttribute('fill', 'none');
            this.style.color = '';
        }
    });
});

// ========== Form Validation ==========
function validateEmail(email) {
    return /^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email);
}

function validatePhone(phone) {
    return /^[\d\s+-]{10,}$/.test(phone);
}

// ========== Lazy Loading Images ==========
function initLazyLoading() {
    const images = document.querySelectorAll('img[data-src]');
    const imageObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const img = entry.target;
                img.src = img.dataset.src;
                img.removeAttribute('data-src');
                imageObserver.unobserve(img);
            }
        });
    });

    images.forEach(img => imageObserver.observe(img));
}

initLazyLoading();

// ========== Initialize ==========
document.addEventListener('DOMContentLoaded', () => {
    handleNavbarScroll();
    initCustomCursor();
});
