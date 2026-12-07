/* =========================================
   APP.JS — Portfolio Danielle KWEKEM
   FR : index.html  |  EN : index-en.html
   ========================================= */

document.addEventListener('DOMContentLoaded', () => {

    /* --- Détection de la langue courante --- */
    // Fonctionne sur les deux pages grâce à <html lang="fr"> / <html lang="en">
    const isEN = document.documentElement.lang === 'en';

    /* --- Typed.js --- */
    if (typeof Typed !== 'undefined' && document.querySelector('.multiple')) {
        new Typed('.multiple', {
            strings: isEN
                ? ['DevOps Engineer', 'Cloud Architect', 'Power Platform Dev']
                : ['Ingénieure DevOps', 'Architecte Cloud', 'Dev Power Platform'],
            typeSpeed: 70,
            backSpeed: 40,
            backDelay: 1500,
            loop: true,
        });
    }

    /* --- Burger menu --- */
    const burger = document.getElementById('menu-burger');
    const nav    = document.querySelector('.navigation');

    if (burger && nav) {
        burger.addEventListener('click', () => {
            nav.classList.toggle('open');
            burger.classList.toggle('bx-x');
            burger.classList.toggle('bx-menu');
        });
        nav.querySelectorAll('a').forEach(link => {
            link.addEventListener('click', () => {
                nav.classList.remove('open');
                burger.classList.remove('bx-x');
                burger.classList.add('bx-menu');
            });
        });
    }

    /* --- Header sticky --- */
    window.addEventListener('scroll', () => {
        document.querySelector('header')
            .classList.toggle('sticky', window.scrollY > 10);
    });

    /* --- Navigation active au scroll --- */
    const navLinks = document.querySelectorAll('.navigation a');
    const navObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                navLinks.forEach(link => {
                    link.classList.toggle('active',
                        link.getAttribute('href') === '#' + entry.target.id);
                });
            }
        });
    }, { threshold: 0.4 });

    document.querySelectorAll('section[id]').forEach(s => navObserver.observe(s));

    /* --- Lang toggle : bascule entre les deux pages --- */
    const langBtn = document.getElementById('langToggle');
    if (langBtn) {
        langBtn.addEventListener('click', () => {
            window.location.href = isEN ? 'index.html' : 'index-en.html';
        });
    }

    /* --- Carrousel --- */
    const slides   = document.querySelectorAll('.slide');
    const dots     = document.querySelectorAll('.dot');
    const progress = document.getElementById('progressBar');
    let current    = 0;
    let timer;
    const DELAY    = 3000;

    function goTo(index) {
        slides[current].classList.remove('active');
        dots[current].classList.remove('active');
        current = (index + slides.length) % slides.length;
        slides[current].classList.add('active');
        dots[current].classList.add('active');

        if (progress) {
            progress.style.transition = 'none';
            progress.style.width = '0%';
            requestAnimationFrame(() => {
                requestAnimationFrame(() => {
                    progress.style.transition = `width ${DELAY}ms linear`;
                    progress.style.width = '100%';
                });
            });
        }
    }

    function startAuto() {
        clearInterval(timer);
        timer = setInterval(() => goTo(current + 1), DELAY);
    }

    dots.forEach(dot => {
        dot.addEventListener('click', () => {
            goTo(parseInt(dot.dataset.index));
            startAuto();
        });
    });

    if (slides.length > 0) {
        goTo(0);
        startAuto();
    }

    /* --- Timeline ScrollReveal --- */
    const tlObserver = new IntersectionObserver((entries) => {
        entries.forEach(e => {
            if (e.isIntersecting) e.target.classList.add('visible');
        });
    }, { threshold: 0.15 });

    document.querySelectorAll('.timeline-item').forEach(item => tlObserver.observe(item));

    /* --- Animation skill-cards au scroll --- */
    const cardObserver = new IntersectionObserver((entries) => {
        entries.forEach(entry => {
            if (entry.isIntersecting) {
                const cards = entry.target.querySelectorAll('.skill-card');
                cards.forEach((card, i) => {
                    setTimeout(() => card.classList.add('visible'), i * 80);
                });
                cardObserver.unobserve(entry.target);
            }
        });
    }, { threshold: 0.1 });

    document.querySelectorAll('.skills-grid').forEach(grid => cardObserver.observe(grid));

    /* --- ScrollReveal global --- */
    if (typeof ScrollReveal !== 'undefined') {
        ScrollReveal().reveal('.about-text, .carousel-wrapper', {
            delay: 200, distance: '40px', origin: 'left',
        });
    }
});