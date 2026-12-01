/**
 * Configuración central de Vantage Web.
 *
 * Los datos de contacto se definen en variables de entorno (ver .env.example),
 * así no queda ningún dato escrito en el código:
 *   VITE_WHATSAPP_NUMBER  → indicativo + número, solo dígitos (Colombia: 57 + 10 dígitos)
 *   VITE_INSTAGRAM_URL    → URL completa del perfil oficial (opcional)
 *   VITE_CONTACT_EMAIL    → correo de contacto (opcional)
 *   VITE_SITE_URL         → dominio público, para canonical, sitemap y Open Graph (opcional)
 *
 * Si un dato no está configurado o no es válido, la web no lo muestra y los
 * botones de contacto llevan al formulario de la página en lugar de un enlace roto.
 */
const env = import.meta.env

/** Acepta números internacionales de 8 a 15 dígitos; para Colombia exige 57 + 10 dígitos. */
export function isValidWhatsAppNumber(digits: string) {
  if (!/^\d+$/.test(digits)) return false
  if (digits.startsWith('57')) return digits.length === 12
  return digits.length >= 8 && digits.length <= 15
}

const rawWhatsApp = String(env.VITE_WHATSAPP_NUMBER ?? '').replace(/\D/g, '')
const rawInstagram = String(env.VITE_INSTAGRAM_URL ?? '').trim()
const rawEmail = String(env.VITE_CONTACT_EMAIL ?? '').trim()

if (import.meta.env.DEV && rawWhatsApp && !isValidWhatsAppNumber(rawWhatsApp)) {
  console.warn(
    `[Vantage Web] VITE_WHATSAPP_NUMBER no es válido (${rawWhatsApp.length} dígitos). Los botones de contacto usarán el formulario hasta que se corrija.`,
  )
}

export const site = {
  name: 'Vantage Web',
  tagline: 'Diseño y desarrollo web',
  whatsappNumber: isValidWhatsAppNumber(rawWhatsApp) ? rawWhatsApp : '',
  /** Solo se acepta un perfil concreto (instagram.com/usuario), nunca la portada genérica. */
  instagram: /^https:\/\/(www\.)?instagram\.com\/[\w.]+\/?$/.test(rawInstagram) ? rawInstagram : '',
  email: /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(rawEmail) ? rawEmail : '',
  location: 'Colombia',
  year: 2026,
} as const

export const hasWhatsApp = site.whatsappNumber !== ''

/** Mensajes precargados según el servicio consultado. */
export const messages = {
  quote: '¡Hola, Vantage Web! Me gustaría cotizar una página web para mi negocio.',
  offer: '¡Hola, Vantage Web! Me interesa la oferta de lanzamiento: una página web profesional para mi negocio.',
  menu: '¡Hola, Vantage Web! Vi la demo de la carta digital con QR y quiero una para mi negocio.',
  plan: (plan: string) => `¡Hola, Vantage Web! Me interesa el paquete ${plan}. ¿Me pueden dar más información?`,
  similar: (project: string) =>
    `¡Hola, Vantage Web! Vi la demo "${project}" en su portafolio y me gustaría un diseño similar para mi negocio.`,
}

/** Enlace de WhatsApp con mensaje precargado. Solo es válido si hay un número configurado. */
export function whatsappLink(message: string = messages.quote) {
  return `https://wa.me/${site.whatsappNumber}?text=${encodeURIComponent(message)}`
}

/**
 * Props para cualquier botón de contacto: abre WhatsApp si está configurado;
 * si no, lleva al formulario de contacto de la página.
 */
export function contactLink(message: string = messages.quote) {
  return hasWhatsApp
    ? { href: whatsappLink(message), target: '_blank', rel: 'noopener noreferrer' }
    : { href: '/#contacto' }
}

export const navLinks = [
  { id: 'inicio', label: 'Inicio' },
  { id: 'disenos', label: 'Diseños' },
  { id: 'servicios', label: 'Servicios' },
  { id: 'planes', label: 'Planes' },
  { id: 'nosotros', label: 'Nosotros' },
  { id: 'contacto', label: 'Contacto' },
] as const
