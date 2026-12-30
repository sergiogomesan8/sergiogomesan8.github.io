/** Opens a destination from the planet that was clicked, as if flying into it. */
for (const planet of document.querySelectorAll<HTMLElement>('[data-destination]')) {
  planet.addEventListener('click', () => {
    const destination = document.getElementById(planet.dataset.destination ?? '');
    if (!(destination instanceof HTMLDialogElement)) return;

    const { left, top, width, height } = planet.getBoundingClientRect();
    destination.style.setProperty('--from-x', `${left + width / 2}px`);
    destination.style.setProperty('--from-y', `${top + height / 2}px`);
    destination.showModal();
  });
}
