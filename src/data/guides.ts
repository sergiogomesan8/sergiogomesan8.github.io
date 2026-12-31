export interface Guide {
  id: string;
  title: string;
  summary: string;
  tags: string[];
  /** Where to read more about it. */
  document: { title: string; href: string };
  /** Path of the icon, drawn as a line in a 24x24 box. */
  icon: string;
  color: string;
}

const documents = 'https://github.com/sergiogomesan8/how-i-build-software/blob/main/docs';

export const guides: Guide[] = [
  {
    id: 'vertical-slicing',
    title: 'Vertical slicing',
    summary: 'How I split work so that each piece delivers something the user can check, the most valuable first.',
    tags: ['Features', 'Stories', 'Tasks'],
    document: { title: 'Vertical slicing', href: `${documents}/planning/vertical-slicing.md` },
    icon: 'M4 5h16v14H4zM9.3 5v14M14.7 5v14',
    color: '#0B6FB8',
  },
  {
    id: 'double-loop',
    title: 'The double loop',
    summary: 'How I build a change: a failing scenario first, then small test-driven cycles until it passes.',
    tags: ['TDD', 'Gherkin', 'Tidy First'],
    document: { title: 'Specs that don’t rot', href: `${documents}/ai-assisted-development/spec-driven-development.md` },
    icon: 'M20 12a8 8 0 1 1-2.6-5.9M20 3v4.5h-4.5M15 12a3 3 0 1 1-1-2.2',
    color: '#0A7F6B',
  },
];
