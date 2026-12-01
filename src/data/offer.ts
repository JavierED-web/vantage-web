/**
 * Oferta de lanzamiento y paquetes. Edita aquí precios y contenidos:
 * la sección "Planes" se genera a partir de estos datos.
 */
export const launchOffer = {
  badge: 'Oferta de lanzamiento',
  title: 'Tu negocio, listo para vender en internet',
  description:
    'Una página web profesional para que tus clientes conozcan tus servicios, vean tus productos y te contacten fácilmente.',
  includes: [
    'Diseño moderno y adaptable a celulares',
    'Botón directo a WhatsApp',
    'Información de productos o servicios',
    'Ubicación y horarios',
    'Diseño personalizado para tu negocio',
    'Dominio y hosting según el paquete acordado',
  ],
  price: 350000,
  priceNote: 'Precio de lanzamiento para una landing page sencilla. El valor final depende de las funcionalidades y el alcance.',
}

export interface Plan {
  id: string
  name: string
  tagline: string
  priceFrom: number
  features: string[]
  featured?: boolean
}

export const plans: Plan[] = [
  {
    id: 'starter',
    name: 'Starter',
    tagline: 'Para empezar a vender en internet',
    priceFrom: 350000,
    features: ['Landing page de una sección', 'Botón de WhatsApp', 'Información del negocio', 'Adaptada a celulares'],
  },
  {
    id: 'business',
    name: 'Business',
    tagline: 'La presencia completa de tu negocio',
    priceFrom: 600000,
    featured: true,
    features: ['Web de varias páginas', 'Sección de servicios', 'Galería de fotos', 'Formulario y contacto', 'SEO básico'],
  },
  {
    id: 'menu',
    name: 'Digital Menu',
    tagline: 'Para restaurantes, cafés y panaderías',
    priceFrom: 250000,
    features: ['Menú digital con código QR', 'Categorías y productos', 'Pedidos por WhatsApp', 'Fácil de actualizar'],
  },
  {
    id: 'pro',
    name: 'Pro',
    tagline: 'Para proyectos a la medida',
    priceFrom: 1000000,
    features: ['Diseño 100% personalizado', 'Funcionalidades adicionales', 'Reservas, catálogo o tienda', 'Acompañamiento prioritario'],
  },
]

export const formatCOP = (n: number) => `$${n.toLocaleString('es-CO')}`
