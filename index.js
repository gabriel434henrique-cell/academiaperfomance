/* ============================================================
   PERFORMANCE CENTRO DE TREINAMENTO — script.js
   ============================================================ */

// ── Navbar scroll effect ──────────────────────────────────────
const navbar = document.getElementById('navbar');
window.addEventListener('scroll', () => {
  navbar.classList.toggle('scrolled', window.scrollY > 40);
});

// ── Mobile hamburger ──────────────────────────────────────────
const hamburger = document.getElementById('hamburger');
const navLinks  = document.getElementById('navLinks');

hamburger.addEventListener('click', () => {
  hamburger.classList.toggle('open');
  navLinks.classList.toggle('open');
});

// Close menu when a link is clicked
document.querySelectorAll('.nav-link').forEach(link => {
  link.addEventListener('click', () => {
    hamburger.classList.remove('open');
    navLinks.classList.remove('open');
  });
});

// ── Scroll reveal (IntersectionObserver) ─────────────────────
const revealEls = document.querySelectorAll('.reveal');

const revealObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      entry.target.classList.add('visible');
      revealObserver.unobserve(entry.target);
    }
  });
}, { threshold: 0.12 });

revealEls.forEach(el => revealObserver.observe(el));

// ── Active nav link highlight on scroll ──────────────────────
const sections = document.querySelectorAll('section[id]');
const links    = document.querySelectorAll('.nav-link');

const sectionObserver = new IntersectionObserver((entries) => {
  entries.forEach(entry => {
    if (entry.isIntersecting) {
      links.forEach(l => l.classList.remove('active'));
      const active = document.querySelector(`.nav-link[href="#${entry.target.id}"]`);
      if (active) active.classList.add('active');
    }
  });
}, { rootMargin: '-40% 0px -55% 0px' });

sections.forEach(s => sectionObserver.observe(s));

// ── Smooth scroll for anchor links ───────────────────────────
document.querySelectorAll('a[href^="#"]').forEach(anchor => {
  anchor.addEventListener('click', function(e) {
    const target = document.querySelector(this.getAttribute('href'));
    if (target) {
      e.preventDefault();
      const offset = parseInt(getComputedStyle(document.documentElement).getPropertyValue('--nav-h') || '80');
      const top = target.getBoundingClientRect().top + window.pageYOffset - offset;
      window.scrollTo({ top, behavior: 'smooth' });
    }
  });
});

// ── Botão flutuante de acessibilidade ────────────────────────
const accessFabBtn = document.getElementById('accessFabBtn');
const accessPanel  = document.getElementById('accessPanel');
const highContrastBtn = document.getElementById('highContrastBtn');
const largeFontBtn    = document.getElementById('largeFontBtn');
const resetAccessBtn  = document.getElementById('resetAccessBtn');
const colorDots       = document.querySelectorAll('.color-dot');

// Toggle painel
accessFabBtn.addEventListener('click', (e) => {
  e.stopPropagation();
  accessPanel.classList.toggle('open');
});

// Fechar ao clicar fora
document.addEventListener('click', (e) => {
  if (!e.target.closest('.access-fab')) {
    accessPanel.classList.remove('open');
  }
});

// Troca de cor de destaque
function setAccentColor(color) {
  document.documentElement.style.setProperty('--red', color);
  // Derivar versões glow/dark
  document.documentElement.style.setProperty('--red-dark', shadeColor(color, -20));
  document.documentElement.style.setProperty('--red-glow', hexToRgba(color, 0.35));
  colorDots.forEach(d => d.classList.toggle('active', d.dataset.color === color));
  localStorage.setItem('accentColor', color);
}

colorDots.forEach(dot => {
  dot.addEventListener('click', () => setAccentColor(dot.dataset.color));
});

// Alto contraste
highContrastBtn.addEventListener('click', () => {
  document.body.classList.toggle('high-contrast');
  highContrastBtn.classList.toggle('on');
  localStorage.setItem('highContrast', document.body.classList.contains('high-contrast'));
});

// Fonte grande
largeFontBtn.addEventListener('click', () => {
  document.body.classList.toggle('large-font');
  largeFontBtn.classList.toggle('on');
  localStorage.setItem('largeFont', document.body.classList.contains('large-font'));
});

// Reset
resetAccessBtn.addEventListener('click', () => {
  setAccentColor('#ff0000');
  document.body.classList.remove('high-contrast', 'large-font');
  highContrastBtn.classList.remove('on');
  largeFontBtn.classList.remove('on');
  localStorage.removeItem('accentColor');
  localStorage.removeItem('highContrast');
  localStorage.removeItem('largeFont');
});

// Persistência
(function restorePrefs() {
  const savedColor = localStorage.getItem('accentColor');
  if (savedColor) setAccentColor(savedColor);

  if (localStorage.getItem('highContrast') === 'true') {
    document.body.classList.add('high-contrast');
    highContrastBtn.classList.add('on');
  }
  if (localStorage.getItem('largeFont') === 'true') {
    document.body.classList.add('large-font');
    largeFontBtn.classList.add('on');
  }
})();

// Helpers de cor
function hexToRgba(hex, alpha) {
  const r = parseInt(hex.slice(1,3),16);
  const g = parseInt(hex.slice(3,5),16);
  const b = parseInt(hex.slice(5,7),16);
  return `rgba(${r},${g},${b},${alpha})`;
}

function shadeColor(hex, percent) {
  let num = parseInt(hex.replace('#',''), 16);
  let r = Math.min(255, Math.max(0, (num >> 16) + percent));
  let g = Math.min(255, Math.max(0, ((num >> 8) & 0x00FF) + percent));
  let b = Math.min(255, Math.max(0, (num & 0x0000FF) + percent));
  return '#' + ((r << 16) | (g << 8) | b).toString(16).padStart(6,'0');
}
