import { useEffect } from 'react'
import { useSeo } from '../lib/seo'
import { MenuApp } from '../components/qr-demo/MenuApp'
import { restaurant } from '../components/qr-demo/menuData'
import { Link } from '../lib/router'
import { LogoMark } from '../components/ui/Logo'

/** Menú de Casa Aurora a pantalla completa: es la página a la que apunta el código QR. */
export default function MenuPage() {
  useSeo({
    title: `${restaurant.name}: carta digital QR (demo) | Vantage Web`,
    description:
      'Demo de carta digital con código QR para restaurantes: categorías, fotos, precios y disponibilidad de productos. Creada por Vantage Web.',
    path: '/menu/casa-aurora',
  })

  useEffect(() => {
    document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#FBF6EE')
    return () => document.querySelector('meta[name="theme-color"]')?.setAttribute('content', '#07070A')
  }, [])

  return (
    <div className="bg-[#FBF6EE]">
      <main className="mx-auto max-w-md shadow-[0_0_60px_-20px_rgb(0_0_0/0.25)]">
        <MenuApp />
      </main>
      <Link
        href="/#menu-qr"
        className="mx-auto flex max-w-md items-center justify-center gap-2 bg-[#0B0B10] px-4 py-3 text-xs text-white/80"
      >
        <LogoMark className="size-5" />
        Demo creada por <strong className="text-white">Vantage Web</strong> · Quiero un menú así →
      </Link>
    </div>
  )
}
