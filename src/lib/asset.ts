/** Prefix a public file with the Vite base so GitHub Pages subpaths resolve. */
export function assetUrl(path: string): string {
  return `${import.meta.env.BASE_URL}${path.replace(/^\//, "")}`;
}
