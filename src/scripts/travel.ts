import { reducedMotion } from '../lib/reduced-motion';

const cover = document.querySelector<HTMLElement>('.cover');

function openFrom(planet: HTMLElement, destination: HTMLDialogElement) {
  const { left, top, width, height } = planet.getBoundingClientRect();
  destination.style.setProperty('--from-x', `${left + width / 2}px`);
  destination.style.setProperty('--from-y', `${top + height / 2}px`);
  destination.showModal();
}

function scrollDownTo(section: HTMLElement) {
  section.focus({ preventScroll: true });
  section.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth' });
}

for (const planet of document.querySelectorAll<HTMLElement>('[data-destination]')) {
  planet.addEventListener('click', () => {
    const destination = document.getElementById(planet.dataset.destination ?? '');
    if (destination instanceof HTMLDialogElement) openFrom(planet, destination);
    else if (destination) scrollDownTo(destination);
  });
}

// The cover stays pinned under the sections, so the browser never scrolls back to it for keyboard users.
cover?.addEventListener('focusin', ({ target }) => {
  if (target instanceof Element && target.matches(':focus-visible')) scrollTo({ top: 0 });
});
