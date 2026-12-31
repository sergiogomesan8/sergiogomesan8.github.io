export interface Project {
  id: string;
  name: string;
  summary: string;
  tags: string[];
  href: string;
  license: string;
  /** Path of the icon, drawn as a line in a 24x24 box. */
  icon: string;
  color: string;
  install: { title: string; commands: string[] };
  highlights: { title: string; items: { name: string; summary: string }[] };
  /** Ids of the guides that explain the ideas behind it. */
  guides: string[];
}

export const projects: Project[] = [
  {
    id: 'how-i-build-software',
    name: 'how-i-build-software',
    summary: 'How I develop software with AI coding agents: principles and a Claude Code plugin that applies them.',
    tags: ['Claude Code', 'Plugin', 'TDD'],
    href: 'https://github.com/sergiogomesan8/how-i-build-software',
    license: 'MIT',
    icon: 'M4 6l6 6-6 6M13 18h7',
    color: '#5B1FD0',
    install: {
      title: 'Install it in Claude Code',
      commands: [
        '/plugin marketplace add sergiogomesan8/how-i-build-software',
        '/plugin install no-yolo@how-i-build-software',
      ],
    },
    highlights: {
      title: 'Some of its skills',
      items: [
        { name: 'slicing', summary: 'Splits a feature into vertical stories.' },
        { name: 'specs', summary: 'Acceptance scenarios before any code.' },
        { name: 'tdd', summary: 'Drives the double loop, step by step.' },
        { name: 'commit', summary: 'Checks, shows the change and asks first.' },
      ],
    },
    guides: ['vertical-slicing', 'double-loop'],
  },
];
