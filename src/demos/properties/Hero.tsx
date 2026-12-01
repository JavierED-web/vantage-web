import { MapPin, Search } from 'lucide-react'
import type { DemoHeroProps } from '../registry'
import { img } from '../../lib/utils'

export const luxeFont = { fontFamily: '"Marcellus", Georgia, serif' }

export default function PropertiesHero({ preview }: DemoHeroProps) {
  // En la miniatura del portafolio el título no es un encabezado (evita varios h1 en la página).
  const Title = preview ? 'p' : 'h1'
  return (
    <div className="@container bg-[#F7F4EF] text-[#1C1A17]">
      <section className={`relative ${preview ? 'min-h-[800px]' : ''}`}>
        <nav className="mx-auto flex max-w-6xl items-center justify-between px-6 py-6">
          <span className="text-lg tracking-[0.15em] @3xl:text-2xl @3xl:tracking-[0.2em]" style={luxeFont}>
            LUXE<span className="text-[#B89B72]">·</span>PROPERTIES
          </span>
          <ul className="hidden gap-10 text-sm text-[#1C1A17]/70 @3xl:flex">
            <li><a href="#luxe-propiedades">Propiedades</a></li>
            <li><a href="#luxe-asesores">Asesores</a></li>
          </ul>
          <a href="#luxe-asesores" className="border-b border-[#1C1A17] pb-0.5 text-sm">Contactar</a>
        </nav>

        <div className="mx-auto max-w-6xl px-6">
          <div className="grid items-end gap-6 pt-6 @5xl:grid-cols-[1fr_auto] @5xl:pt-10">
            <Title className="text-5xl leading-[1.05] @5xl:text-[5.5rem]" style={luxeFont}>
              Espacios que elevan
              <br />
              tu forma de vivir
            </Title>
            <p className="max-w-xs text-[#1C1A17]/60">
              Residencias exclusivas en Bogotá, Medellín y Cartagena, seleccionadas una a una.
            </p>
          </div>

          <div className="relative mt-10">
            <img
              src={img('1613490493576-7fde63acd811', preview ? 1000 : 2000, preview ? 480 : 960)}
              alt="Casa moderna con piscina"
              className="h-[340px] w-full object-cover @5xl:h-[440px]"
              loading={preview ? 'lazy' : 'eager'}
            />
            <div className="relative mx-4 -mt-10 grid gap-px bg-[#1C1A17]/10 shadow-2xl @3xl:absolute @3xl:inset-x-10 @3xl:-bottom-10 @3xl:mx-0 @3xl:mt-0 @3xl:grid-cols-[1fr_1fr_1fr_auto]">
              {[
                ['Ubicación', 'Bogotá, Chicó'],
                ['Tipo', 'Apartamento'],
                ['Presupuesto', '$2.000 – 4.000 M'],
              ].map(([label, value]) => (
                <div key={label} className="bg-white px-6 py-5">
                  <p className="text-[11px] tracking-[0.2em] text-[#1C1A17]/50 uppercase">{label}</p>
                  <p className="mt-1 flex items-center gap-1.5">
                    {label === 'Ubicación' && <MapPin className="size-4 text-[#B89B72]" />}
                    {value}
                  </p>
                </div>
              ))}
              <a href="#luxe-propiedades" className="flex items-center justify-center gap-2 bg-[#1C1A17] px-8 py-5 text-white">
                <Search className="size-4" /> Buscar
              </a>
            </div>
          </div>
        </div>
      </section>
    </div>
  )
}
