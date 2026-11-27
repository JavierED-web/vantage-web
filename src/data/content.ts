import {
  Building2,
  Gauge,
  LayoutTemplate,
  MessageCircle,
  MonitorSmartphone,
  MousePointerClick,
  Palette,
  RefreshCcw,
  Search,
  ShoppingBag,
  Smartphone,
  Sparkles,
  Store,
  Target,
  type LucideIcon,
} from 'lucide-react'

export interface Item {
  icon: LucideIcon
  title: string
  text: string
}

export const services: Item[] = [
  { icon: Building2, title: 'Diseño web empresarial', text: 'Sitios profesionales para empresas que buscan mejorar su presencia digital.' },
  { icon: LayoutTemplate, title: 'Landing pages', text: 'Páginas para presentar productos, servicios o campañas y convertir visitantes en clientes.' },
  { icon: ShoppingBag, title: 'Tiendas online', text: 'Experiencias digitales para vender tus productos en internet.' },
  { icon: Store, title: 'Webs para negocios locales', text: 'Soluciones para restaurantes, barberías, panaderías, veterinarias, gimnasios y más.' },
  { icon: RefreshCcw, title: 'Rediseño web', text: 'Modernizamos páginas antiguas para mejorar su apariencia, experiencia y rendimiento.' },
  { icon: MonitorSmartphone, title: 'Diseño responsive', text: 'Webs que se ven y funcionan bien en celulares, tablets, laptops y computadores.' },
]

export const benefits: Item[] = [
  { icon: Palette, title: 'Diseño personalizado', text: 'Nada de plantillas: cada web parte de tu marca.' },
  { icon: Smartphone, title: 'Adaptada a móviles', text: 'Pensada primero para el celular de tus clientes.' },
  { icon: MousePointerClick, title: 'Experiencia intuitiva', text: 'Que tus visitantes encuentren lo que buscan.' },
  { icon: Sparkles, title: 'Moderna y profesional', text: 'Una imagen que transmite confianza.' },
  { icon: Search, title: 'SEO básico', text: 'Estructura lista para aparecer en Google.' },
  { icon: Gauge, title: 'Carga optimizada', text: 'Imágenes y código ligeros, sin esperas.' },
  { icon: MessageCircle, title: 'Integración con WhatsApp', text: 'Del clic a la conversación en un paso.' },
  { icon: Target, title: 'Enfoque en clientes', text: 'Cada sección tiene un objetivo: convertir.' },
]

export const process = [
  { n: '01', title: 'Descubrimos', text: 'Conocemos tu negocio, tus objetivos y lo que necesitas.' },
  { n: '02', title: 'Diseñamos', text: 'Creamos una propuesta visual moderna y adaptada a tu marca.' },
  { n: '03', title: 'Desarrollamos', text: 'Construimos tu página web y optimizamos su funcionamiento.' },
  { n: '04', title: 'Lanzamos', text: 'Publicamos tu sitio y te entregamos una presencia digital lista para crecer.' },
]
