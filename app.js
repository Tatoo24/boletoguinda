/* ===== app.js — Interactions ===== */
(function () {
    'use strict';

    /* ── Scroll-reveal with IntersectionObserver ── */
    const reveals = document.querySelectorAll('.reveal');
    const revealObs = new IntersectionObserver(
        (entries) => {
            entries.forEach((e) => {
                if (e.isIntersecting) {
                    e.target.classList.add('visible');
                    revealObs.unobserve(e.target);
                }
            });
        },
        { threshold: 0.15 }
    );
    reveals.forEach((el) => revealObs.observe(el));

    /* ── Navbar scroll effect ── */
    const navbar = document.getElementById('navbar');
    const onScroll = () => {
        navbar.classList.toggle('scrolled', window.scrollY > 40);
    };
    window.addEventListener('scroll', onScroll, { passive: true });
    onScroll();

    /* ── Mobile nav toggle ── */
    const navToggle = document.getElementById('navToggle');
    const navLinks = document.getElementById('navLinks');
    navToggle.addEventListener('click', () => {
        navLinks.classList.toggle('open');
        navToggle.setAttribute(
            'aria-expanded',
            navLinks.classList.contains('open')
        );
    });
    navLinks.querySelectorAll('a').forEach((a) => {
        a.addEventListener('click', () => navLinks.classList.remove('open'));
    });

    /* ── FAQ accordion ── */
    document.querySelectorAll('.faq-item__question').forEach((btn) => {
        btn.addEventListener('click', () => {
            const item = btn.closest('.faq-item');
            const answer = item.querySelector('.faq-item__answer');
            const isOpen = item.classList.contains('open');

            document.querySelectorAll('.faq-item').forEach((fi) => {
                fi.classList.remove('open');
                fi.querySelector('.faq-item__answer').style.maxHeight = null;
            });

            if (!isOpen) {
                item.classList.add('open');
                answer.style.maxHeight = answer.scrollHeight + 'px';
            }
        });
    });

    /* ── Smooth scroll for anchors ── */
    document.querySelectorAll('a[href^="#"]').forEach((anchor) => {
        anchor.addEventListener('click', function (e) {
            const target = document.querySelector(this.getAttribute('href'));
            if (target) {
                e.preventDefault();
                target.scrollIntoView({ behavior: 'smooth', block: 'start' });
            }
        });
    });

    /* ══════════════════════════════════════════
       NEW: Countdown Timer — June 6, 2026
       ══════════════════════════════════════════ */
    const TARGET_DATE = new Date('2026-06-06T20:00:00-05:00'); // Peru time (UTC-5)

    function updateCountdown() {
        const now = new Date();
        let diff = TARGET_DATE - now;
        if (diff < 0) diff = 0;

        const days = Math.floor(diff / (1000 * 60 * 60 * 24));
        const hours = Math.floor((diff / (1000 * 60 * 60)) % 24);
        const mins = Math.floor((diff / (1000 * 60)) % 60);
        const secs = Math.floor((diff / 1000) % 60);

        const pad = (n) => String(n).padStart(2, '0');
        document.getElementById('cd-days').textContent = pad(days);
        document.getElementById('cd-hours').textContent = pad(hours);
        document.getElementById('cd-mins').textContent = pad(mins);
        document.getElementById('cd-secs').textContent = pad(secs);
    }
    updateCountdown();
    setInterval(updateCountdown, 1000);

    /* ══════════════════════════════════════════
       NEW: Animated Number Counter (Social Proof)
       ══════════════════════════════════════════ */
    const statNums = document.querySelectorAll('.proof-stat__num');
    let statsAnimated = false;

    const counterObs = new IntersectionObserver(
        (entries) => {
            entries.forEach((entry) => {
                if (entry.isIntersecting && !statsAnimated) {
                    statsAnimated = true;
                    animateCounters();
                    counterObs.disconnect();
                }
            });
        },
        { threshold: 0.3 }
    );

    const proofSection = document.getElementById('social-proof');
    if (proofSection) counterObs.observe(proofSection);

    function animateCounters() {
        statNums.forEach((el) => {
            const target = parseInt(el.dataset.target, 10);
            const suffix = el.dataset.suffix || '';
            const duration = 1800;
            const start = performance.now();

            function tick(now) {
                const elapsed = now - start;
                const progress = Math.min(elapsed / duration, 1);
                // ease-out cubic
                const eased = 1 - Math.pow(1 - progress, 3);
                const current = Math.round(eased * target);
                el.textContent = current + suffix;
                if (progress < 1) requestAnimationFrame(tick);
            }
            requestAnimationFrame(tick);
        });
    }

    /* ══════════════════════════════════════════
       NEW: Ticket Quantity Selector
       ══════════════════════════════════════════ */
    const TICKET_PRICE = 5;
    const MAX_TICKETS = 10;
    let ticketQty = 1;

    const qtyDisplay = document.getElementById('ticketQty');
    const totalDisplay = document.getElementById('ticketTotal');
    const minusBtn = document.getElementById('ticketMinus');
    const plusBtn = document.getElementById('ticketPlus');

    function updateTicketUI() {
        qtyDisplay.textContent = ticketQty;
        totalDisplay.textContent = 'S/ ' + (ticketQty * TICKET_PRICE).toFixed(2);
    }

    if (minusBtn && plusBtn) {
        minusBtn.addEventListener('click', () => {
            if (ticketQty > 1) { ticketQty--; updateTicketUI(); }
        });
        plusBtn.addEventListener('click', () => {
            if (ticketQty < MAX_TICKETS) { ticketQty++; updateTicketUI(); }
        });
    }

    /* ══════════════════════════════════════════
       NEW: Urgency counter animation on load
       ══════════════════════════════════════════ */
    const ticketsSoldEl = document.getElementById('ticketsSold');
    if (ticketsSoldEl) {
        const targetTickets = 523;
        const dur = 1200;
        const startTime = performance.now();

        function tickCount(now) {
            const elapsed = now - startTime;
            const progress = Math.min(elapsed / dur, 1);
            const eased = 1 - Math.pow(1 - progress, 3);
            ticketsSoldEl.textContent = Math.round(eased * targetTickets);
            if (progress < 1) requestAnimationFrame(tickCount);
        }
        requestAnimationFrame(tickCount);
    }

})();
