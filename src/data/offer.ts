/**
 * Oferta de lanzamiento y paquetes. Edita aquí precios y contenidos:
 * la sección "Planes" se genera a partir de estos datos.
 */
export const launchOffer = {
  badge: 'Oferta de lanzamiento',
  title: 'Tu negocio, listo para vender en internet',
  description:
    'Una página web profesional para que tus clientes conozcan tus servicios, vean tus productos y te contacten en un clic.',
  includes: [
    'Diseño moderno y adaptable a celulares',
    'Botón directo a WhatsApp',
    'Información de productos o servicios',
    'Ubicación y horarios',
    'Diseño personalizado para tu negocio',
    'Dominio y hosting según el paquete acordado',
  ],
  price: 350000,
  priceNote: 'Precio inicial para una landing page sencilla. El valor final depende de las funcionalidades y el alcance.',
}

export interface Plan {
  id: string
  name: string
  /** Para quién está pensado. */
  idealFor: string
  /** Qué problema resuelve. */
  solves: string
  priceFrom: number
  includes: string[]
  /** Aclaraciones de lo que no incluye. */
  excludes?: string[]
  featured?: boolean
}

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    idealFor: 'Emprendedores y negocios que aún no tienen web.',
    solves: 'Que te encuentren en internet y te escriban directo.',
    priceFrom: 350000,
    includes: ['Landing page de una sola página', 'Botón de WhatsApp', 'Servicios, ubicación y horarios', 'Adaptada a celulares'],
    excludes: ['Tienda online o pagos'],
  },
  {
    id: 'business',
    name: 'Business',
    idealFor: 'Negocios con varios servicios que mostrar.',
    solves: 'Una presencia completa que genere confianza.',
    priceFrom: 600000,
    featured: true,
    includes: ['Web de varias páginas', 'Sección de servicios', 'Galería de fotos', 'Formulario y botones de contacto', 'SEO básico: títulos y descripciones'],
    excludes: ['Tienda online o pagos'],
  },
  {
    id: 'menu',
    name: 'Digital Menu',
    idealFor: 'Restaurantes, cafeterías y panaderías.',
    solves: 'Una carta visual y actualizada sin reimprimir.',
    priceFrom: 250000,
    includes: [
      'Consulta de la carta con código QR',
      'Categorías y productos organizados',
      'Fotografías y descripciones',
      'Precios visibles',
      'Indicadores de disponibilidad',
      'Diseño personalizado',
      'Actualización del contenido gestionada por Vantage Web',
    ],
    excludes: ['Pedidos en línea, pagos o delivery'],
  },
  {
    id: 'pro',
    name: 'Pro',
    idealFor: 'Proyectos con necesidades específicas.',
    solves: 'Funciones a la medida de tu forma de trabajar.',
    priceFrom: 1000000,
    includes: ['Diseño 100% personalizado', 'Funcionalidades adicionales a definir', 'Catálogo, reservas o tienda según el alcance', 'Integraciones según el proyecto'],
  },
]

export const pricingNote =
  'Los precios son iniciales: el valor definitivo depende del alcance de cada proyecto. Dominio, hosting, mantenimiento y funcionalidades adicionales se cotizan según las condiciones acordadas.'

export const formatCOP = (n: number) => `$${n.toLocaleString('es-CO')}`
