import { useEffect, useState, type AnchorHTMLAttributes, type MouseEvent } from 'react'

/**
 * Router mínimo basado en la History API.
 * Rutas: "/" (inicio) y "/demos/:slug" (demostraciones).
 */
const NAV_EVENT = 'vantage:navigate'

export function navigate(to: string) {
  const url = new URL(to, location.origin)
  const samePath = url.pathname === location.pathname
  history.pushState({}, '', url.pathname + url.hash)
  window.dispatchEvent(new Event(NAV_EVENT))
  if (samePath && url.hash) {
    document.getElementById(url.hash.slice(1))?.scrollIntoView({ behavior: 'smooth' })
  }
}

export function usePath() {
  const [path, setPath] = useState(location.pathname)
  useEffect(() => {
    const update = () => setPath(location.pathname)
    window.addEventListener('popstate', update)
    window.addEventListener(NAV_EVENT, update)
    return () => {
      window.removeEventListener('popstate', update)
      window.removeEventListener(NAV_EVENT, update)
    }
  }, [])
  return path
}

/** Enlace interno que navega sin recargar la página. */
export function Link({ href = '/', onClick, ...props }: AnchorHTMLAttributes<HTMLAnchorElement> & { href: string }) {
  const handle = (e: MouseEvent<HTMLAnchorElement>) => {
    onClick?.(e)
    if (e.defaultPrevented || e.button !== 0 || e.metaKey || e.ctrlKey || e.shiftKey || e.altKey) return
    e.preventDefault()
    navigate(href)
  }
  return <a href={href} onClick={handle} {...props} />
}
