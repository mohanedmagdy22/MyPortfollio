/* ─────────────────────────────────────────────────────────
   SOPHIA LAURENT — PORTFOLIO JS
   ───────────────────────────────────────────────────────── */

'use strict';

// ── CUSTOM CURSOR ─────────────────────────────────────────
const cursor    = document.getElementById('cursor');
const cursorDot = document.getElementById('cursorDot');

let mouseX = 0, mouseY = 0;
let curX   = 0, curY   = 0;

document.addEventListener('mousemove', e => {
  mouseX = e.clientX;
  mouseY = e.clientY;
  cursorDot.style.left = mouseX + 'px';
  cursorDot.style.top  = mouseY + 'px';
});

function animateCursor() {
  curX += (mouseX - curX) * 0.12;
  curY += (mouseY - curY) * 0.12;
  cursor.style.left = curX + 'px';
  cursor.style.top  = curY + 'px';
  requestAnimationFrame(animateCursor);
}
animateCursor();

// Hover effect on interactive elements
const hoverTargets = document.querySelectorAll('a, button, .p-card, .usp-card, .tool-card, .edu-card, .c-link');
hoverTargets.forEach(el => {
  el.addEventListener('mouseenter', () => document.body.classList.add('cursor-hover'));
  el.addEventListener('mouseleave', () => document.body.classList.remove('cursor-hover'));
});


// ── STICKY NAV ────────────────────────────────────────────
const nav = document.getElementById('nav');

window.addEventListener('scroll', () => {
  nav.classList.toggle('scrolled', window.scrollY > 60);
});


// ── MOBILE HAMBURGER ──────────────────────────────────────
const hamburger  = document.getElementById('hamburger');
const mobileMenu = document.getElementById('mobileMenu');
const mobLinks   = document.querySelectorAll('.mob-link');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('active');
  mobileMenu.classList.toggle('open');
  document.body.style.overflow = mobileMenu.classList.contains('open') ? 'hidden' : '';
});

mobLinks.forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('active');
    mobileMenu.classList.remove('open');
    document.body.style.overflow = '';
  });
});


// ── SCROLL REVEAL (IntersectionObserver) ──────────────────
const revealEls = document.querySelectorAll('.reveal, .reveal-left, .reveal-right');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('in-view');
    }
  });
}, { threshold: 0.12, rootMargin: '0px 0px -40px 0px' });

revealEls.forEach(el => revealObserver.observe(el));


// ── TOOL BAR ANIMATION ────────────────────────────────────
// Tool cards need the 'in-view' class to trigger the skill bar CSS animation
const toolCards = document.querySelectorAll('.tool-card');

const toolObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      // Stagger is handled via CSS transition-delay
      entry.target.classList.add('in-view');
      toolObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.2 });

toolCards.forEach(card => toolObserver.observe(card));


// ── HERO TEXT STAGGERED ENTRY ─────────────────────────────
// The hero elements start hidden via .reveal class; trigger them after a brief delay
window.addEventListener('DOMContentLoaded', () => {
  const heroRevealEls = document.querySelectorAll('.hero .reveal');
  heroRevealEls.forEach((el, i) => {
    setTimeout(() => {
      el.classList.add('in-view');
    }, 200 + i * 180);
  });
});


// ── SMOOTH ACTIVE NAV HIGHLIGHT ───────────────────────────
const sections  = document.querySelectorAll('section[id], header[id]');
const navLinks  = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      const id = entry.target.getAttribute('id');
      navLinks.forEach(link => {
        link.classList.toggle('active', link.getAttribute('href') === `#${id}`);
      });
    }
  });
}, { threshold: 0.4 });

sections.forEach(sec => sectionObserver.observe(sec));

// Basic active style via JS
const style = document.createElement('style');
style.textContent = `.nav-link.active { color: var(--gold-light) !important; }
.nav-link.active::after { width: 100% !important; }`;
document.head.appendChild(style);


// ── SUBTLE TILT ON PORTFOLIO CARDS ───────────────────────
const tiltCards = document.querySelectorAll('[data-tilt]');

tiltCards.forEach(card => {
  card.addEventListener('mousemove', e => {
    const rect   = card.getBoundingClientRect();
    const x      = e.clientX - rect.left;
    const y      = e.clientY - rect.top;
    const cx     = rect.width  / 2;
    const cy     = rect.height / 2;
    const rotateX = ((y - cy) / cy) * -5;
    const rotateY = ((x - cx) / cx) *  5;
    card.style.transform = `perspective(800px) rotateX(${rotateX}deg) rotateY(${rotateY}deg) translateY(-8px)`;
  });

  card.addEventListener('mouseleave', () => {
    card.style.transform = '';
    card.style.transition = 'transform .6s cubic-bezier(.25,.46,.45,.94)';
    setTimeout(() => { card.style.transition = ''; }, 600);
  });
});


// ── CONTACT FORM ─────────────────────────────────────────
const contactForm   = document.getElementById('contactForm');
const formSuccess   = document.getElementById('formSuccess');

contactForm.addEventListener('submit', e => {
  e.preventDefault();

  // Animate button
  const btn = contactForm.querySelector('.btn-submit');
  const originalText = btn.innerHTML;
  btn.innerHTML = 'Sending… ✦';
  btn.disabled = true;
  btn.style.opacity = '.7';

  setTimeout(() => {
    btn.innerHTML = originalText;
    btn.disabled  = false;
    btn.style.opacity = '1';
    contactForm.reset();
    formSuccess.classList.add('show');
    setTimeout(() => formSuccess.classList.remove('show'), 5000);
  }, 1600);
});


// ── SMOOTH SCROLL POLYFILL (for older browsers) ───────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      target.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  });
});


// ── PARALLAX ON HERO BACKGROUND ORBS ─────────────────────
const hero = document.querySelector('.hero');

window.addEventListener('scroll', () => {
  const scrolled = window.scrollY;
  if (scrolled < window.innerHeight) {
    const heroContent = hero.querySelector('.hero-content');
    if (heroContent) {
      heroContent.style.transform = `translateY(${scrolled * 0.3}px)`;
      heroContent.style.opacity   = 1 - scrolled / (window.innerHeight * 0.75);
    }
  }
}, { passive: true });