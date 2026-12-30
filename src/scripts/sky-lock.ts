/** Freezes the sky on the colour of the moment and remembers it for the next visit. */
const STORAGE_KEY = 'sky-locked-at';

const root = document.documentElement;
const button = document.querySelector<HTMLButtonElement>('[data-sky-lock]');
const label = document.querySelector<HTMLElement>('[data-sky-lock-label]');
const layer = document.querySelector<HTMLElement>('.sky-layer');

const isLocked = () => root.dataset.sky === 'locked';

function render() {
  const action = isLocked() ? 'Unlock color' : 'Lock color';
  button?.setAttribute('aria-label', action);
  if (label) label.textContent = action;
}

/** Milliseconds into the colour cycle right now. */
function cyclePosition(): number {
  const [animation] = layer?.getAnimations() ?? [];
  const { delay = 0, duration = 0 } = animation?.effect?.getTiming() ?? {};
  return (Number(animation?.currentTime ?? 0) - delay) % Number(duration);
}

button?.addEventListener('click', () => {
  if (isLocked()) {
    delete root.dataset.sky;
    localStorage.removeItem(STORAGE_KEY);
  } else {
    root.dataset.sky = 'locked';
    localStorage.setItem(STORAGE_KEY, String(Math.round(cyclePosition())));
  }
  render();
});

render();
