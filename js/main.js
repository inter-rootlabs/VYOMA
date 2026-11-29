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

// ========== Navbar Scroll Effect ==========
function handleNavbarScroll() {
    if (window.scrollY > 50) {
        navbar.classList.add('scrolled');
    } else {
        navbar.classList.remove('scrolled');
    }
}

window.addEventListener('scroll', handleNavbarScroll);

// ========== Mobile Menu ==========
function toggleMobileMenu() {
    mobileMenuToggle.classList.toggle('active');
    mobileMenu.classList.toggle('active');
    document.body.style.overflow = mobileMenu.classList.contains('active') ? 'hidden' : '';
}

if (mobileMenuToggle) {
    mobileMenuToggle.addEventListener('click', toggleMobileMenu);
}

// Close mobile menu when clicking a link
document.querySelectorAll('.mobile-nav-links a').forEach(link => {
    link.addEventListener('click', () => {
        mobileMenuToggle.classList.remove('active');
        mobileMenu.classList.remove('active');
        document.body.style.overflow = '';
    });
});

// ========== Custom Cursor ==========
function initCustomCursor() {
    if (!cursor || !cursorDot) return;

    // Only show on devices with fine pointer (mouse)
    if (window.matchMedia('(hover: hover) and (pointer: fine)').matches) {
        cursor.style.display = 'block';
        cursorDot.style.display = 'block';

        document.addEventListener('mousemove', (e) => {
            cursor.style.left = e.clientX - 10 + 'px';
            cursor.style.top = e.clientY - 10 + 'px';
            cursorDot.style.left = e.clientX - 2 + 'px';
            cursorDot.style.top = e.clientY - 2 + 'px';
        });

        // Add hover effect to interactive elements
        const interactiveElements = document.querySelectorAll('a, button, input, select, textarea, .property-card, .video-card, .article-card');
        interactiveElements.forEach(el => {
            el.addEventListener('mouseenter', () => cursor.classList.add('hover'));
            el.addEventListener('mouseleave', () => cursor.classList.remove('hover'));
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

// ========== Intersection Observer for Animations ==========
const observerOptions = {
    threshold: 0.1,
    rootMargin: '0px 0px -50px 0px'
};

const observer = new IntersectionObserver((entries) => {
    entries.forEach(entry => {
        if (entry.isIntersecting) {
            entry.target.classList.add('visible');
            observer.unobserve(entry.target);
        }
    });
}, observerOptions);

// Observe elements for animation
document.querySelectorAll('.property-card, .why-card, .video-card, .article-card, .agent-card').forEach(el => {
    el.style.opacity = '0';
    el.style.transform = 'translateY(30px)';
    el.style.transition = 'opacity 0.6s ease, transform 0.6s ease';
    observer.observe(el);
});

// Add visible class styles dynamically
const style = document.createElement('style');
style.textContent = `
    .property-card.visible,
    .why-card.visible,
    .video-card.visible,
    .article-card.visible,
    .agent-card.visible {
        opacity: 1 !important;
        transform: translateY(0) !important;
    }
`;
document.head.appendChild(style);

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

// ========== Performance: Debounce Scroll Events ==========
function debounce(func, wait) {
    let timeout;
    return function executedFunction(...args) {
        const later = () => {
            clearTimeout(timeout);
            func(...args);
        };
        clearTimeout(timeout);
        timeout = setTimeout(later, wait);
    };
}

const debouncedScrollHandler = debounce(() => {
    handleNavbarScroll();
    handleScrollTop();
}, 10);

window.addEventListener('scroll', debouncedScrollHandler);
