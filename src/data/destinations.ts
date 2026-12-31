export interface Destination {
  id: string;
  label: string;
  accent: string;
  background: string;
  image: string;
}

export interface Planet extends Destination {
  /** 0 is the orbit closest to the centre. */
  orbit: number;
  size: number;
  /** Where the label sits, relative to the planet's height. */
  labelTop: string;
  /** Position along the orbit when the page loads, from 0 to 1. */
  start: number;
}

export const aboutMe: Destination = {
  id: 'about-me',
  label: 'About me',
  accent: '#7DF7FF',
  background: '#0B4A66',
  image: 'sergio',
};

export const planets: Planet[] = [
  { id: 'how-i-work', label: 'How I work', accent: '#2BF5C8', background: '#004C9A', image: 'planet-how-i-work', orbit: 0, size: 158, labelTop: '89%', start: 0.055 },
  { id: 'projects', label: 'Projects', accent: '#FF6CD0', background: '#8A0CA0', image: 'planet-projects', orbit: 1, size: 184, labelTop: '86%', start: 0.37 },
  { id: 'experience', label: 'Experience', accent: '#FFB02E', background: '#B01440', image: 'planet-timeline', orbit: 2, size: 158, labelTop: '92%', start: 0.64 },
  { id: 'practices', label: 'Practices', accent: '#D4FF3A', background: '#3214C8', image: 'planet-practices', orbit: 3, size: 152, labelTop: '90%', start: 0.89 },
];

/** The destinations that live further down the page, in order. The rest open over it. */
export const sections: Destination[] = ['experience', 'projects', 'how-i-work'].flatMap((id) => planets.filter((planet) => planet.id === id));
