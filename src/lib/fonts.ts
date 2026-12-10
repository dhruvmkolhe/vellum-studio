const loaded = new Set<string>()

/** Injects a Google Fonts stylesheet once per query string. */
export function loadFonts(query: string) {
  if (!query || loaded.has(query) || typeof document === 'undefined') return
  loaded.add(query)
  const link = document.createElement('link')
  link.rel = 'stylesheet'
  link.href = `https://fonts.googleapis.com/css2?${query}&display=swap`
  document.head.appendChild(link)
}
