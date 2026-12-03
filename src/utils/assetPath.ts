/// <reference types="vite/client" />

export const resolveAssetUrl = (path?: string): string => {
  if (!path) return '';
  if (/^(https?:|data:|blob:)/.test(path)) return path;
  const base = import.meta.env.BASE_URL || './';
  const normalizedBase = base.endsWith('/') ? base : `${base}/`;
  const normalizedPath = path.replace(/^(\.\/|\/)+/, '');
  return `${normalizedBase}${normalizedPath}`;
};
