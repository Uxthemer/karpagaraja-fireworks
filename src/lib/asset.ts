// Prefix public/ asset paths with the Vite base (GitHub Pages subpath support).
export const asset = (path: string) => `${import.meta.env.BASE_URL.replace(/\/$/, '')}${path.startsWith('/') ? path : `/${path}`}`;
