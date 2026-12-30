import { reducedMotion } from '../lib/reduced-motion';

const container = document.querySelector<HTMLElement>('[data-projects]');
const list = container?.querySelector<HTMLElement>('[data-project-list]');
const details = [...(container?.querySelectorAll<HTMLElement>('[data-project]') ?? [])];
let lastOpened: HTMLElement | undefined;

function show(project?: HTMLElement) {
  if (list) list.hidden = project !== undefined;
  for (const detail of details) detail.hidden = detail !== project;
}

for (const opener of container?.querySelectorAll<HTMLElement>('[data-open-project]') ?? []) {
  opener.addEventListener('click', () => {
    const project = details.find(({ dataset }) => dataset.project === opener.dataset.openProject);
    if (!project) return;
    lastOpened = opener;
    show(project);
    project.querySelector('h2')?.focus({ preventScroll: true });
    container?.scrollIntoView({ behavior: reducedMotion.matches ? 'auto' : 'smooth' });
  });
}

for (const closer of container?.querySelectorAll('[data-close-project]') ?? []) {
  closer.addEventListener('click', () => {
    show();
    lastOpened?.focus();
  });
}
