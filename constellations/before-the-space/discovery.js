/* Reveal a star on the first touch; follow the native link on the second. */
(() => {
  'use strict';
  const map = document.querySelector('.before-map');
  if (!map) return;
  const touch = matchMedia('(hover: none), (pointer: coarse)');
  let active = null;
  const clear = () => {
    if (active) active.classList.remove('is-discovered');
    active = null;
  };
  map.addEventListener('click', event => {
    const star = event.target.closest('.before-node');
    if (!star || !touch.matches || event.detail === 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey || event.button !== 0) return;
    if (star === active) return;
    event.preventDefault();
    clear();
    active = star;
    star.classList.add('is-discovered');
  });
  document.addEventListener('click', event => {
    if (!event.target.closest('.before-node')) clear();
  });
  document.addEventListener('keydown', event => {
    if (event.key === 'Escape') clear();
  });
  window.addEventListener('pagehide', clear);
})();
