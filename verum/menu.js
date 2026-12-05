const menu = document.querySelector('#menu');
const nav = document.querySelector('#nav');
const mobile = window.matchMedia('(max-width: 760px)');
document.documentElement.classList.add('enhanced');

function setOpen(open) {
  nav.classList.toggle('open', open);
  menu.setAttribute('aria-expanded', String(open));
  menu.textContent = open ? 'Fechar ×' : 'Menu ☰';
}

function syncMenu() {
  menu.hidden = !mobile.matches;
  setOpen(false);
}

menu.addEventListener('click', () => setOpen(menu.getAttribute('aria-expanded') === 'false'));
nav.addEventListener('click', () => setOpen(false));
document.addEventListener('keydown', event => {
  if (event.key === 'Escape' && nav.classList.contains('open')) {
    setOpen(false);
    menu.focus();
  }
});
mobile.addEventListener('change', syncMenu);
syncMenu();

const cover = document.querySelector('.cover');
const header = document.querySelector('header');
const motion = window.matchMedia('(prefers-reduced-motion: no-preference)');
let frame = 0;

function updateCover() {
  frame = 0;
  const rect = cover.getBoundingClientRect();
  const distance = Math.min(rect.height, Math.max(0, header.offsetHeight - rect.top));
  cover.style.setProperty('--photo-offset', (distance * 0.62).toFixed(1) + 'px');
}

function scheduleCover() {
  if (!frame) frame = requestAnimationFrame(updateCover);
}

function syncMotion() {
  if (motion.matches) {
    updateCover();
    window.addEventListener('scroll', scheduleCover, { passive: true });
    window.addEventListener('resize', scheduleCover);
  } else {
    window.removeEventListener('scroll', scheduleCover);
    window.removeEventListener('resize', scheduleCover);
    cancelAnimationFrame(frame);
    frame = 0;
    cover.style.removeProperty('--photo-offset');
  }
}
motion.addEventListener('change', syncMotion);
syncMotion();
