/**
 * Proyectos del portafolio. Para añadir una demo nueva:
 * 1. Crea su carpeta en src/demos/<slug>/ con Hero.tsx y Page.tsx.
 * 2. Regístrala en src/demos/registry.ts.
 * 3. Añade aquí su ficha.
 */
export type FilterGroup = 'restaurantes' | 'salud' | 'belleza' | 'comercio' | 'servicios' | 'otros'

export interface Project {
  slug: string
  name: string
  category: string
  group: FilterGroup
  description: string
  features: string[]
  /** Color representativo para detalles de la tarjeta. */
  accent: string
  /** Mensaje corto sobre el estilo visual. */
  style: string
}

export const filters: Array<{ id: 'todos' | FilterGroup; label: string }> = [
  { id: 'todos', label: 'Todos' },
  { id: 'restaurantes', label: 'Restaurantes' },
  { id: 'salud', label: 'Salud' },
  { id: 'belleza', label: 'Belleza' },
  { id: 'comercio', label: 'Comercio' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'otros', label: 'Otros' },
]

export const projects: Project[] = [
  {
    slug: 'vantage-veterinary',
    name: 'Vantage Veterinary',
    category: 'Clínica veterinaria',
    group: 'salud',
    description: 'Una clínica cálida y confiable, con agenda de citas y servicios claros para dueños de mascotas.',
    features: ['Agenda de citas', 'Urgencias 24/7', 'Equipo médico'],
    accent: '#3D8B72',
    style: 'Cálido · orgánico',
  },
  {
    slug: 'aura-restaurant',
    name: 'Aura Restaurant',
    category: 'Restaurante de autor',
    group: 'restaurantes',
    description: 'Experiencia gastronómica nocturna y elegante, con carta interactiva y reservas.',
    features: ['Carta por categorías', 'Reservas', 'Galería'],
    accent: '#C8A96A',
    style: 'Oscuro · editorial',
  },
  {
    slug: 'nova-fitness',
    name: 'Nova Fitness',
    category: 'Gimnasio y entrenamiento',
    group: 'otros',
    description: 'Energía pura: horarios de clases, planes de membresía y una estética que motiva.',
    features: ['Horario de clases', 'Planes', 'Entrenadores'],
    accent: '#C6FF00',
    style: 'Audaz · alto contraste',
  },
  {
    slug: 'luxe-properties',
    name: 'Luxe Properties',
    category: 'Inmobiliaria',
    group: 'servicios',
    description: 'Propiedades exclusivas presentadas con calma, buscador por ciudad y fichas detalladas.',
    features: ['Buscador', 'Fichas de propiedad', 'Asesores'],
    accent: '#B89B72',
    style: 'Lujo · minimalista',
  },
  {
    slug: 'barber-studio',
    name: 'Barber Studio',
    category: 'Barbería premium',
    group: 'belleza',
    description: 'Tradición y estilo: lista de precios, barberos y reserva de turno en segundos.',
    features: ['Lista de precios', 'Barberos', 'Reserva de turno'],
    accent: '#D4A15A',
    style: 'Vintage · masculino',
  },
  {
    slug: 'techstore',
    name: 'TechStore',
    category: 'Tienda de tecnología',
    group: 'comercio',
    description: 'Catálogo de productos con filtros, carrito funcional y una interfaz limpia orientada a vender.',
    features: ['Catálogo', 'Carrito', 'Ofertas'],
    accent: '#2F6BFF',
    style: 'Limpio · e-commerce',
  },
  {
    slug: 'sweet-bakery',
    name: 'Sweet Bakery',
    category: 'Panadería y repostería',
    group: 'restaurantes',
    description: 'Dulce y artesanal: productos del día, pedidos de tortas y un tono cercano.',
    features: ['Productos del día', 'Pedidos', 'Historia'],
    accent: '#F29BAE',
    style: 'Pastel · artesanal',
  },
  {
    slug: 'dentalcare',
    name: 'DentalCare',
    category: 'Clínica odontológica',
    group: 'salud',
    description: 'Una clínica moderna y transparente: tratamientos, financiación y valoración gratuita.',
    features: ['Tratamientos', 'Financiación', 'Valoración'],
    accent: '#14B8C4',
    style: 'Clínico · fresco',
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
