const base = import.meta.env.BASE_URL.replace(/\/$/, '');

export const art = (name: string) => `${base}/art/${name}.webp`;
