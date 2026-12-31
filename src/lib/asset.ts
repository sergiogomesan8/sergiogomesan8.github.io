const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const art = (name: string) => `${base}/art/${name}.webp`;
export const logo = (file: string) => `${base}/logos/${file}`;
export const page = (path: string) => `${base}/${path}`;
