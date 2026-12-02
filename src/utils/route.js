const PAGES = ['wardrobe', 'outfit', 'shop', 'exchange']

export function parseHash(hash = '') {
  const raw = hash.replace(/^#\/?/, '')
  const [path, qs = ''] = raw.split('?')
  const params = Object.fromEntries(new URLSearchParams(qs))
  const page = PAGES.includes(path) ? path : 'home'
  return { page, params, key: hash || '#/' }
}

export function buildHash(page, params = {}) {
  const qs = new URLSearchParams()
  Object.entries(params).forEach(([key, value]) => {
    if (value !== undefined && value !== null && `${value}` !== '') qs.set(key, String(value))
  })
  const query = qs.toString()
  const path = page === 'home' ? '' : page
  return `#/${path}${query ? `?${query}` : ''}`
}
