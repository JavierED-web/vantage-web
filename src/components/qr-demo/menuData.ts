/**
 * Carta de demostración del restaurante ficticio Casa Aurora.
 * Es una carta para consultar en la mesa: no hay pedidos, carrito ni pagos.
 * `available: false` marca un producto como "Agotado por hoy".
 */
export interface Product {
  id: string
  name: string
  description: string
  price: number
  photo: string
  available: boolean
  tag?: string
}

export interface Category {
  id: string
  label: string
  products: string[]
}

export const products: Record<string, Product> = {
  aurora: { id: 'aurora', name: 'Hamburguesa Aurora', description: 'Carne artesanal, queso cheddar, cebolla caramelizada y salsa de la casa.', price: 28900, photo: '1568901346375-23c9450c58cd', available: true, tag: 'Favorito' },
  alfredo: { id: 'alfredo', name: 'Pasta Alfredo', description: 'Fettuccine en salsa cremosa de parmesano, mantequilla y pimienta negra.', price: 26000, photo: '1645112411341-6c4fd023714a', available: true, tag: 'Recomendado' },
  frutosRojos: { id: 'frutosRojos', name: 'Limonada de frutos rojos', description: 'Limonada natural con fresas, moras y hierbabuena.', price: 9000, photo: '1595981267035-7b04ca84a82d', available: true, tag: 'Favorito' },
  nachos: { id: 'nachos', name: 'Nachos de la casa', description: 'Totopos con queso fundido, guacamole, pico de gallo y crema agria.', price: 16000, photo: '1513456852971-30c0b8199d4d', available: true, tag: 'Para compartir' },
  papas: { id: 'papas', name: 'Papas rústicas', description: 'Papas con piel, doradas con romero, ajo y sal marina.', price: 12000, photo: '1630384060421-cb20d0e0649d', available: true },
  mozzarella: { id: 'mozzarella', name: 'Mozzarella sticks', description: 'Bastones de mozzarella apanados con salsa marinara.', price: 15000, photo: '1531749668029-2db88e4276c7', available: false },
  bowl: { id: 'bowl', name: 'Bowl de pollo', description: 'Pollo a la plancha, arroz, aguacate, vegetales frescos y aderezo de la casa.', price: 24000, photo: '1546069901-ba9599a7e63c', available: true },
  lomo: { id: 'lomo', name: 'Lomo a la parrilla', description: 'Lomo de res de 300 g, papas rústicas y chimichurri.', price: 38000, photo: '1600891964092-4316c288032e', available: true, tag: 'Premium' },
  clasica: { id: 'clasica', name: 'Burger clásica', description: 'Carne a la parrilla, queso, lechuga fresca y tomate.', price: 23900, photo: '1571091718767-18b5b1457add', available: true },
  bbq: { id: 'bbq', name: 'Burger BBQ', description: 'Doble carne, tocineta crocante, cebolla morada y salsa BBQ ahumada.', price: 29900, photo: '1553979459-d2229ba7433b', available: false },
  limonada: { id: 'limonada', name: 'Limonada natural', description: 'Limonada fresca preparada al momento.', price: 8000, photo: '1621263764928-df1444c5e859', available: true },
  cocacola: { id: 'cocacola', name: 'Coca-Cola', description: 'Botella personal de 400 ml, servida con hielo.', price: 5000, photo: '1554866585-cd94860890b7', available: true },
  brownie: { id: 'brownie', name: 'Brownie de chocolate', description: 'Brownie artesanal tibio con salsa de chocolate.', price: 10000, photo: '1606313564200-e75d5e30476c', available: true, tag: 'Favorito' },
  cheesecake: { id: 'cheesecake', name: 'Cheesecake', description: 'Base de galleta, crema de queso y salsa de frutos rojos.', price: 12000, photo: '1533134242443-d4fd215305ad', available: true },
}

export const categories: Category[] = [
  { id: 'favoritos', label: 'Favoritos de la casa', products: ['aurora', 'alfredo', 'frutosRojos'] },
  { id: 'entradas', label: 'Entradas', products: ['nachos', 'papas', 'mozzarella'] },
  { id: 'principales', label: 'Platos principales', products: ['alfredo', 'bowl', 'lomo'] },
  { id: 'hamburguesas', label: 'Hamburguesas', products: ['aurora', 'clasica', 'bbq'] },
  { id: 'bebidas', label: 'Bebidas', products: ['limonada', 'frutosRojos', 'cocacola'] },
  { id: 'postres', label: 'Postres', products: ['brownie', 'cheesecake'] },
]

export const restaurant = {
  name: 'Casa Aurora',
  heroPhoto: '1504674900247-0877df9cc836',
  tagline: 'Una experiencia de sabor en cada plato.',
  description: 'Cocina de autor con ingredientes frescos, para disfrutar sin prisa en nuestra mesa.',
  hours: 'Abierto ahora · hasta las 10:00 p. m.',
  table: 'Mesa 12',
  domain: 'casaaurora.menu',
}

export const MENU_PATH = '/menu/casa-aurora'

export const cop = (n: number) => `$${n.toLocaleString('es-CO')}`
