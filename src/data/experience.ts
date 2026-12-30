export interface Stop {
  years: string;
  role: string;
  company: string;
  summary?: string;
  /** Diameter of the planet: the longer the stop, the bigger it is. */
  size: number;
  /** Surface of the planet, from the base to the highlight. */
  colors: [string, string, string, string];
}

/** Oldest first: the ship flies down towards the present. */
export const experience: Stop[] = [
  {
    years: '2022',
    role: 'Web Developer',
    company: 'NTT DATA, Salamanca',
    summary: 'Web apps for clients, with Scrum.',
    size: 64,
    colors: ['#8A0CA0', '#FF4FA8', '#FFA0D8', '#FFE6F5'],
  },
  {
    years: '2022 – 2023',
    role: 'Full Stack Engineer',
    company: 'Correcto, Madrid',
    summary: 'Angular web app and Chrome extension.',
    size: 88,
    colors: ['#0B4A66', '#1E7BFF', '#6FD0FF', '#E6FBFF'],
  },
  {
    years: '2023 – 2025',
    role: 'Product Backend Engineer',
    company: 'Correcto, Madrid',
    summary: 'Backend for a startup that improves written Spanish with AI.',
    size: 116,
    colors: ['#0B5E78', '#12A5A0', '#2BF5C8', '#D8FFF0'],
  },
  {
    years: '2026 – now',
    role: 'Software Engineer',
    company: 'Cabify (Ads), Madrid',
    size: 96,
    colors: ['#7A3BFF', '#A98BFF', '#35F2FF', '#E6FBFF'],
  },
];
