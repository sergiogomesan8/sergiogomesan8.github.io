const base = import.meta.env.BASE_URL.replace(/\/$/, '');

/** URL of an illustration in `public/art`, wherever the site is hosted. */
export const art = (name: string) => `${base}/art/${name}.webp`;
