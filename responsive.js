/* Layout measurements and keyboard navigation, shared by both homepages. */
(() => {
  'use strict';
  const header = document.querySelector('.cinema-header');
  const menu = document.querySelector('#cinema-menu');
  const toggle = document.querySelector('#menu-open');
  if (!header || !menu || !toggle) return;
  const dismiss = document.createElement('button');
  dismiss.type = 'button';
  dismiss.className = 'menu-dismiss';
  dismiss.textContent = document.documentElement.lang === 'en' ? 'Close menu' : 'Cerrar menú';
  menu.prepend(dismiss);
  dismiss.addEventListener('click', () => {
    toggle.click();
    toggle.focus();
  });

  const measureHeader = () => {
    const offset = header.getBoundingClientRect().height + 16;
    document.documentElement.style.setProperty('--header-offset', `${offset}px`);
  };
  measureHeader();
  if ('ResizeObserver' in window) new ResizeObserver(measureHeader).observe(header);
  else window.addEventListener('resize', measureHeader);

  document.addEventListener('keydown', event => {
    if (menu.hidden || event.key !== 'Tab') return;
    const stops = [...menu.querySelectorAll('button, a[href]')];
    const index = stops.indexOf(document.activeElement);
    const next = event.shiftKey ? index - 1 : index + 1;
    event.preventDefault();
    stops[(next + stops.length) % stops.length].focus();
  });

  // Move keyboard focus as well as scroll position after an in-page navigation.
  document.addEventListener('click', event => {
    const link = event.target.closest('a[href^="#"]');
    if (!link || event.defaultPrevented || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return;
    const id = link.getAttribute('href').slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    if (!menu.hidden) toggle.click();
    if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1');
    requestAnimationFrame(() => target.focus({ preventScroll: true }));
  });
})();
