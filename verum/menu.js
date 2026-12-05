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
