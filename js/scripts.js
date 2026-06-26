// ==============================
// Core Initialization
// ==============================
document.addEventListener('DOMContentLoaded', () => {
    initTheme();
    initNavigation();
    initTypingEffect();
    initScrollAnimations();
    initProjectFilter();
    initCounterAnimation();
    initContactForm();
    initBackToTop();
});

// Theme Toggle
function initTheme() {
    const toggle = document.getElementById('themeToggle');
    const saved = localStorage.getItem('theme');
    
    if (saved === 'light' || (!saved && !window.matchMedia('(prefers-color-scheme: dark)').matches)) {
        document.documentElement.classList.add('light-mode');
    }
    
    toggle.addEventListener('click', () => {
        document.documentElement.classList.toggle('light-mode');
        localStorage.setItem('theme', document.documentElement.classList.contains('light-mode') ? 'light' : 'dark');
    });
}

// Navigation
function initNavigation() {
    const navbar = document.getElementById('navbar');
    const menuToggle = document.getElementById('menuToggle');
    const navMenu = document.getElementById('navMenu');
    const navLinks = document.querySelectorAll('.nav-link');
    
    window.addEventListener('scroll', () => {
        navbar.classList.toggle('scrolled', window.scrollY > 50);
        updateActiveLink();
    });
    
    menuToggle.addEventListener('click', () => navMenu.classList.toggle('open'));
    navLinks.forEach(link => link.addEventListener('click', () => navMenu.classList.remove('open')));
    
    function updateActiveLink() {
        const sections = document.querySelectorAll('section[id]');
        let current = '';
        sections.forEach(section => {
            const top = section.offsetTop - 100;
            if (window.scrollY >= top && window.scrollY < top + section.offsetHeight) {
                current = section.getAttribute('id');
            }
        });
        navLinks.forEach(link => {
            link.classList.remove('active');
            if (link.getAttribute('href') === '#' + current) link.classList.add('active');
        });
    }
}

// Typing Effect
function initTypingEffect() {
    const el = document.getElementById('typedName');
    const names = ['你的名字', 'Your Name'];
    let i = 0, ci = 0, del = false;
    
    function type() {
        const name = names[i];
        ci += del ? -1 : 1;
        el.textContent = name.substring(0, ci);
        
        if (!del && ci === name.length) { del = true; setTimeout(type, 2000); return; }
        if (del && ci === 0) { del = false; i = (i + 1) % names.length; setTimeout(type, 500); return; }
        setTimeout(type, del ? 50 : 100);
    }
    setTimeout(type, 1500);
}

// Scroll Animations
function initScrollAnimations() {
    const observer = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                entry.target.classList.add('aos-animate');
                entry.target.querySelectorAll('.skill-bar-fill').forEach(bar => {
                    const w = bar.getAttribute('data-width');
                    if (w) setTimeout(() => bar.style.width = w + '%', 200);
                });
            }
        });
    }, { threshold: 0.1, rootMargin: '0px 0px -50px 0px' });
    document.querySelectorAll('[data-aos]').forEach(el => observer.observe(el));
}

// Project Filter
function initProjectFilter() {
    const btns = document.querySelectorAll('.filter-btn');
    const cards = document.querySelectorAll('.project-card');
    btns.forEach(btn => btn.addEventListener('click', () => {
        btns.forEach(b => b.classList.remove('active'));
        btn.classList.add('active');
        const filter = btn.getAttribute('data-filter');
        cards.forEach(c => {
            if (filter === 'all' || c.getAttribute('data-category') === filter) {
                c.style.display = 'block';
                setTimeout(() => c.style.opacity = '1', 50);
            } else {
                c.style.display = 'none';
            }
        });
    }));
}

// Counter Animation
function initCounterAnimation() {
    const counters = document.querySelectorAll('.stat-number');
    let animated = false;
    const obs = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting && !animated) {
                animated = true;
                counters.forEach(c => {
                    const target = parseInt(c.getAttribute('data-target'));
                    let cur = 0, inc = Math.ceil(target / 60), t = setInterval(() => {
                        cur += inc;
                        if (cur >= target) { c.textContent = target; clearInterval(t); }
                        else c.textContent = cur;
                    }, Math.floor(2000 / target));
                });
            }
        });
    }, { threshold: 0.5 });
    if (counters.length) obs.observe(counters[0].closest('.about-stats'));
}

// Contact Form
function initContactForm() {
    const form = document.getElementById('contactForm');
    form.addEventListener('submit', (e) => {
        e.preventDefault();
        const btn = form.querySelector('.btn-submit');
        const orig = btn.innerHTML;
        btn.innerHTML = '发送中...';
        btn.disabled = true;
        setTimeout(() => {
            btn.innerHTML = '已发送 ✓';
            btn.style.background = '#22c55e';
            setTimeout(() => {
                btn.innerHTML = orig;
                btn.style.background = '';
                btn.disabled = false;
                form.reset();
            }, 3000);
        }, 1500);
    });
}

// Back to Top
function initBackToTop() {
    const btn = document.getElementById('backToTop');
    window.addEventListener('scroll', () => btn.classList.toggle('visible', window.scrollY > 500));
    btn.addEventListener('click', () => window.scrollTo({ top: 0, behavior: 'smooth' }));
}