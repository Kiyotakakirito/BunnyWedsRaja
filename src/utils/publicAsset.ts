/** Build a URL for a file in Vite's public directory that respects the deploy base. */
export const publicAsset = (path: string): string => {
  const base = import.meta.env.BASE_URL;
  return `${base}${path.replace(/^\/+/, '')}`;
};
