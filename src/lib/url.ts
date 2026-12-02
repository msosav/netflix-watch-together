export function withBase(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/$/, '');
  if (path === '' || path === '/') return `${base}/`;
  if (path.startsWith('#')) return `${base}/${path}`;
  if (path.startsWith('/#')) return `${base}${path}`;
  const cleanPath = path.startsWith('/') ? path : `/${path}`;
  return `${base}${cleanPath}`;
}
