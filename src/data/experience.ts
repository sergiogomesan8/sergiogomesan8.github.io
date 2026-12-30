export interface Position {
  role: string;
  years: string;
  summary: string;
  details: string[];
}

export interface Logo {
  file: string;
  width: number;
  background: string;
}

export interface Stage {
  company: string;
  team?: string;
  logo: Logo;
  place: string;
  years: string;
  /** Newest first. */
  positions: Position[];
}

/** One stage for each company, newest first. */
export const experience: Stage[] = [
  {
    company: 'Cabify',
    team: 'Ads',
    logo: { file: 'cabify.svg', width: 84, background: '#fff' },
    place: 'Madrid',
    years: '2026 – now',
    positions: [
      {
        role: 'Software Engineer',
        years: '2026 – now',
        summary: 'Building the ads people see in the Cabify app, from the backend to the app itself.',
        details: [
          'I develop across the whole product: the backend, in Go and Elixir, and the Android and iOS apps. I work closely with product and take initiatives from definition to production. So far that has meant new ad formats, better targeting, and stronger observability, with technical and business alerting and dashboards.',
          'My work goes beyond writing code. I help shape and prioritise what we build, write the technical proposals, plan the rollout, and look at the data afterwards to see whether it worked. I also document our systems and take part in support and operations.',
        ],
      },
    ],
  },
  {
    company: 'Correcto',
    logo: { file: 'correcto.png', width: 112, background: '#fff' },
    place: 'Madrid',
    years: '2022 – 2025',
    positions: [
      {
        role: 'Product Backend Engineer',
        years: '2023 – 2025',
        summary: 'Backend for a startup that improves written Spanish with AI.',
        details: [
          'I worked on the backend services behind the web app and the Chrome extension, in Python with Django REST Framework, following Clean Architecture. I also looked after the infrastructure end to end, from the deployment pipelines to monitoring in production. For a year I was the only backend developer. I also took part in the migration from Google Cloud to AWS, where I set up the production environment.',
        ],
      },
      {
        role: 'Full Stack Engineer',
        years: '2022 – 2023',
        summary: 'Angular web app and Chrome extension.',
        details: [
          'I developed the main web app in Angular and built the Chrome extension, a grammar checker and AI writing tool. On the backend, I worked on several microservices with Node.js and Express.',
        ],
      },
    ],
  },
  {
    company: 'NTT DATA',
    logo: { file: 'ntt-data.svg', width: 104, background: '#0072bc' },
    place: 'Salamanca',
    years: '2022',
    positions: [
      {
        role: 'Web Developer',
        years: '2022',
        summary: 'Web apps for clients, with Scrum.',
        details: ['I built web apps for clients. It was my first full-time job, while I was finishing my degree.'],
      },
    ],
  },
];
