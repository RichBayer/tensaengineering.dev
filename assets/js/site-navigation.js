// Enhance native disclosure controls without requiring JavaScript to navigate.
(() => {
  'use strict';
  const menu = document.getElementById('tensa-menu');
  if (!menu) return;
  const toggle = menu.querySelector('summary');
  const close = (restoreFocus = false) => {
    menu.open = false;
    if (restoreFocus) toggle.focus();
  };
  document.addEventListener('keydown', (event) => {
    if (event.key === 'Escape' && menu.open) {
      event.preventDefault();
      close(true);
    }
  });
  document.addEventListener('click', (event) => {
    if (menu.open && !menu.contains(event.target)) close();
  });
  menu.addEventListener('focusout', (event) => {
    if (menu.open && event.relatedTarget && !menu.contains(event.relatedTarget)) close();
  });
  menu.querySelectorAll('nav a').forEach((link) => {
    link.addEventListener('click', () => close(link.getAttribute('href') === '#top'));
  });
})();
