import { reducedMotion } from '../lib/reduced-motion';

/** Part of the first screen to scroll until the cover has faded into the sky. */
const FADE_LENGTH = 0.75;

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
  planet.addEventListener('click', (event) => {
    const destination = document.getElementById(planet.dataset.destination ?? '');
    if (!destination) return;
    event.preventDefault();
    if (destination instanceof HTMLDialogElement) openFrom(planet, destination);
    else scrollDownTo(destination);
  });
}

// The cover stays pinned under the sections, so the browser never scrolls back to it for keyboard users.
cover?.addEventListener('focusin', ({ target }) => {
  if (target instanceof Element && target.matches(':focus-visible')) scrollTo({ top: 0 });
});

function fadeCover() {
  if (!cover) return;
  const opacity = Math.max(0, 1 - scrollY / (innerHeight * FADE_LENGTH));
  cover.style.opacity = String(opacity);
  cover.style.pointerEvents = opacity === 0 ? 'none' : '';
}

fadeCover();
addEventListener('scroll', fadeCover, { passive: true });
addEventListener('resize', fadeCover);
