/**
 * Resolves a public-folder-relative path (e.g. "images/projects/foo.webp")
 * against the app's actual base path, so it loads correctly no matter how
 * deep the current route is. A plain relative `src` resolves against the
 * current *page* URL in the browser, which breaks on nested routes like
 * /portfolio/crm-saas/ once BrowserRouter is in play — this fixes that.
 */
export function assetUrl(path: string) {
  const base = import.meta.env.BASE_URL
  return `${base}${path.replace(/^\//, '')}`
}
