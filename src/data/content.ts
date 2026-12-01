import {
  Building2,
  Gauge,
  LayoutTemplate,
  MessageCircle,
  MousePointerClick,
  QrCode,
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
  { icon: Building2, title: 'Diseño web empresarial', text: 'Un sitio que explica qué haces y por qué elegirte, pensado para que el visitante te contacte.' },
  { icon: LayoutTemplate, title: 'Landing pages', text: 'Una sola página enfocada en un producto, servicio o campaña, con un objetivo claro: que te escriban.' },
  { icon: ShoppingBag, title: 'Tiendas online', text: 'Tu catálogo de productos en internet, adaptado a la forma en que vendes y entregas.' },
  { icon: Store, title: 'Webs para negocios locales', text: 'Servicios, horarios, ubicación y contacto en un solo lugar para restaurantes, barberías, veterinarias y más.' },
  { icon: RefreshCcw, title: 'Rediseño web', text: 'Modernizamos tu página actual para que se vea profesional, cargue rápido y funcione bien en celulares.' },
  { icon: QrCode, title: 'Cartas digitales QR', text: 'Tus clientes escanean el QR de la mesa y consultan platos, precios y disponibilidad desde su celular.' },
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
