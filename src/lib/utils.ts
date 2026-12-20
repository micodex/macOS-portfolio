/**
 * Resolves a relative asset path in `public/` against the application's base URL.
 * @param path Relative path to the asset inside `public/`
 * (e.g., `'image/wallpaper.png'`),
 * @returns The resolved root-absolute asset URL ready for browser requests.
 * @example
 * // With BASE_URL = '/my-app/'
 * getAssetUrl('/image/wallpaper.png');
 * // '/my-app/image/wallpaper.png'
 * @example
 * // With BASE_URL = '/'
 * getAssetUrl('image/wallpaper.png');
 * // '/image/wallpaper.png'
 */

export function getAssetUrl(path: string): string {
  const base = import.meta.env.BASE_URL.replace(/\/+$/, "");
  const cleanPath = path.replace(/^\/+/, "");

  return `${base}/${cleanPath}`;
}
