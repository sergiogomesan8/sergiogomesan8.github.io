const links = [...document.querySelectorAll<HTMLElement>('[data-section-link]')];

// The current section is the one that crosses the middle of the screen.
const observer = new IntersectionObserver(
  (entries) => {
    for (const { target, isIntersecting } of entries) {
      const link = links.find(({ dataset }) => dataset.destination === target.id);
      if (isIntersecting) link?.setAttribute('aria-current', 'true');
      else link?.removeAttribute('aria-current');
    }
  },
  { rootMargin: '-50% 0px' },
);

for (const { dataset } of links) {
  const section = document.getElementById(dataset.destination ?? '');
  if (section) observer.observe(section);
}
