import { useEffect } from 'react'
import { usePath } from './lib/router'
import Home from './pages/Home'
import DemoPage from './pages/DemoPage'

export default function App() {
  const path = usePath()
  const demo = path.match(/^\/demos\/([\w-]+)\/?$/)

  // Al cambiar de página, empieza desde arriba (salvo que haya un ancla).
  useEffect(() => {
    if (!location.hash) window.scrollTo({ top: 0, behavior: 'instant' as ScrollBehavior })
  }, [path])

  return demo ? <DemoPage key={demo[1]} slug={demo[1]} /> : <Home />
}
