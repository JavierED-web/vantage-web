/**
 * Configuración central de Vantage Web.
 * El número de WhatsApp se define en la variable de entorno VITE_WHATSAPP_NUMBER
 * (ver .env.example). Así no queda ningún número escrito en el código.
 */
const rawNumber = (import.meta.env.VITE_WHATSAPP_NUMBER ?? '') as string

export const site = {
  name: 'Vantage Web',
  tagline: 'Diseño y desarrollo web',
  whatsappNumber: rawNumber.replace(/\D/g, ''),
  instagram: 'https://instagram.com/',
  email: '',
  location: 'Colombia · Trabajamos de forma remota',
  year: 2026,
} as const

export const messages = {
  quote: '¡Hola, Vantage Web! Me gustaría cotizar una página web para mi negocio.',
  offer: '¡Hola, Vantage Web! Me interesa la oferta de lanzamiento: una página web profesional para mi negocio.',
  menu: '¡Hola, Vantage Web! Vi la demo del menú digital QR y quiero un menú así para mi negocio.',
  menuDemo: '¡Hola, Vantage Web! Probé el menú digital de Casa Aurora y me gustaría uno igual para mi negocio.',
  plan: (plan: string) => `¡Hola, Vantage Web! Me interesa el paquete ${plan}. ¿Me pueden dar más información?`,
  similar: (project: string) =>
    `¡Hola, Vantage Web! Vi la demo "${project}" en su portafolio y me gustaría un diseño similar para mi negocio.`,
}

/** Construye un enlace de WhatsApp con un mensaje precargado. */
export function whatsappLink(message: string = messages.quote) {
  const text = encodeURIComponent(message)
  return site.whatsappNumber ? `https://wa.me/${site.whatsappNumber}?text=${text}` : `https://wa.me/?text=${text}`
}

export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'disenos', label: 'Diseños' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'planes', label: 'Planes' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'contacto', label: 'Contacto' },
] as const
