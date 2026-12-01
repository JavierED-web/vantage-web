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
  /** Qué tipo de negocio se beneficia de este diseño. */
  idealFor: string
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
    idealFor: 'Veterinarias, consultorios y centros de salud que agendan citas.',
  },
  {
    slug: 'aura-restaurant',
    name: 'Aura Restaurant',
    category: 'Página web de restaurante',
    group: 'restaurantes',
    description: 'Sitio web completo para un restaurante: presentación, carta por categorías, historia, galería y reservas de mesa.',
    features: ['Carta por categorías', 'Reservas', 'Galería'],
    accent: '#C8A96A',
    style: 'Oscuro · editorial',
    idealFor: 'Restaurantes que quieren su propia página web.',
  },
  {
    slug: 'nova-fitness',
    name: 'Nova Fitness',
    category: 'Gimnasio y entrenamiento',
    group: 'otros',
    description: 'Horarios de clases, planes de membresía y una estética que motiva a inscribirse.',
    features: ['Horario de clases', 'Planes', 'Entrenadores'],
    accent: '#C6FF00',
    style: 'Audaz · alto contraste',
    idealFor: 'Gimnasios, estudios de yoga, crossfit y entrenadores.',
  },
  {
    slug: 'luxe-properties',
    name: 'Luxe Properties',
    category: 'Inmobiliaria',
    group: 'servicios',
    description: 'Propiedades presentadas con calma, buscador por ciudad y tipo, y fichas detalladas.',
    features: ['Buscador', 'Fichas de propiedad', 'Asesores'],
    accent: '#B89B72',
    style: 'Lujo · minimalista',
    idealFor: 'Inmobiliarias, constructoras y asesores de finca raíz.',
  },
  {
    slug: 'barber-studio',
    name: 'Barber Studio',
    category: 'Barbería premium',
    group: 'belleza',
    description: 'Lista de precios, barberos y reserva de turno en segundos.',
    features: ['Lista de precios', 'Barberos', 'Reserva de turno'],
    accent: '#D4A15A',
    style: 'Vintage · masculino',
    idealFor: 'Barberías, peluquerías, spas y centros de estética.',
  },
  {
    slug: 'techstore',
    name: 'TechStore',
    category: 'Tienda de tecnología',
    group: 'comercio',
    description: 'Catálogo con filtros y carrito de demostración, orientado a vender productos.',
    features: ['Catálogo', 'Carrito', 'Ofertas'],
    accent: '#2F6BFF',
    style: 'Limpio · e-commerce',
    idealFor: 'Tiendas de tecnología, ropa o accesorios que venden online.',
  },
  {
    slug: 'sweet-bakery',
    name: 'Sweet Bakery',
    category: 'Panadería y repostería',
    group: 'restaurantes',
    description: 'Productos del día y un configurador de tortas por encargo con precio en vivo.',
    features: ['Productos del día', 'Pedidos', 'Historia'],
    accent: '#F29BAE',
    style: 'Pastel · artesanal',
    idealFor: 'Panaderías, pastelerías y negocios de pedidos por encargo.',
  },
  {
    slug: 'dentalcare',
    name: 'DentalCare',
    category: 'Clínica odontológica',
    group: 'salud',
    description: 'Tratamientos explicados con claridad y una calculadora de cuotas.',
    features: ['Tratamientos', 'Financiación', 'Valoración'],
    accent: '#14B8C4',
    style: 'Clínico · fresco',
    idealFor: 'Clínicas odontológicas, estéticas y consultorios médicos.',
  },
]

export const getProject = (slug: string) => projects.find((p) => p.slug === slug)
