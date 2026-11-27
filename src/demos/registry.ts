import { lazy, type ComponentType, type LazyExoticComponent } from 'react'
import VetHero from './veterinary/Hero'
import RestaurantHero from './restaurant/Hero'
import FitnessHero from './fitness/Hero'
import PropertiesHero from './properties/Hero'
import BarberHero from './barber/Hero'
import TechHero from './techstore/Hero'
import BakeryHero from './bakery/Hero'
import DentalHero from './dental/Hero'

export interface DemoHeroProps {
  /** true cuando se renderiza como miniatura en el portafolio. */
  preview?: boolean
}

interface DemoEntry {
  /** Portada de la demo: se usa en la miniatura y como inicio de la página. */
  Hero: ComponentType<DemoHeroProps>
  /** Página completa, cargada bajo demanda. */
  Page: LazyExoticComponent<ComponentType>
}

export const demos: Record<string, DemoEntry> = {
  'vantage-veterinary': { Hero: VetHero, Page: lazy(() => import('./veterinary/Page')) },
  'aura-restaurant': { Hero: RestaurantHero, Page: lazy(() => import('./restaurant/Page')) },
  'nova-fitness': { Hero: FitnessHero, Page: lazy(() => import('./fitness/Page')) },
  'luxe-properties': { Hero: PropertiesHero, Page: lazy(() => import('./properties/Page')) },
  'barber-studio': { Hero: BarberHero, Page: lazy(() => import('./barber/Page')) },
  techstore: { Hero: TechHero, Page: lazy(() => import('./techstore/Page')) },
  'sweet-bakery': { Hero: BakeryHero, Page: lazy(() => import('./bakery/Page')) },
  dentalcare: { Hero: DentalHero, Page: lazy(() => import('./dental/Page')) },
}
