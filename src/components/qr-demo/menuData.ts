/** Menú de demostración del restaurante ficticio Casa Aurora. */
export interface Product {
  id: string
  name: string
  description: string
  price: number
  photo: string
  tag?: string
  time?: string
}

export interface Category {
  id: string
  label: string
  products: string[]
}

export const products: Record<string, Product> = {
  aurora: { id: 'aurora', name: 'Hamburguesa Aurora', description: 'Carne artesanal, queso cheddar, cebolla caramelizada y salsa de la casa.', price: 28900, photo: '1568901346375-23c9450c58cd', tag: 'Más pedida', time: '15 min' },
  clasica: { id: 'clasica', name: 'Burger Clásica', description: 'Carne a la parrilla, queso, lechuga fresca y tomate.', price: 23900, photo: '1571091718767-18b5b1457add', time: '12 min' },
  doble: { id: 'doble', name: 'Doble Queso', description: 'Doble carne, doble cheddar, pepinillos y mostaza dulce.', price: 31900, photo: '1572802419224-296b0aeee0d9', tag: 'Nueva', time: '15 min' },
  papas: { id: 'papas', name: 'Papas Aurora', description: 'Papas doradas con especias de la casa.', price: 12000, photo: '1573080496219-bb080dd4f877', time: '8 min' },
  huevos: { id: 'huevos', name: 'Huevo sobre masa madre', description: 'Pan de masa madre tostado, huevo de campo y aguacate.', price: 16900, photo: '1525351484163-7529414344d8', time: '10 min' },
  aguacate: { id: 'aguacate', name: 'Tostada de aguacate', description: 'Aguacate, huevo pochado, semillas y aceite de oliva.', price: 18500, photo: '1541519227354-08fa5d50c44d', tag: 'Vegetariano', time: '10 min' },
  pancakes: { id: 'pancakes', name: 'Pancakes de la casa', description: 'Torre de pancakes esponjosos con miel de maple y frutos rojos.', price: 17900, photo: '1567620905732-2d1ec7ab7445', tag: 'Favorito', time: '12 min' },
  francesas: { id: 'francesas', name: 'Tostadas francesas', description: 'Pan brioche, banano caramelizado y arándanos.', price: 19500, photo: '1484723091739-30a097e8f929', time: '12 min' },
  limonada: { id: 'limonada', name: 'Limonada Natural', description: 'Limonada fresca preparada al momento.', price: 8000, photo: '1621263764928-df1444c5e859', time: '3 min' },
  naranja: { id: 'naranja', name: 'Jugo de naranja', description: 'Naranjas recién exprimidas, sin azúcar añadida.', price: 7500, photo: '1600271886742-f049cd451bba', time: '3 min' },
  latte: { id: 'latte', name: 'Café latte', description: 'Espresso de origen colombiano con leche texturizada.', price: 6500, photo: '1509042239860-f550ce710b93', time: '4 min' },
  frutos: { id: 'frutos', name: 'Soda de frutos rojos', description: 'Frutos rojos, hierbabuena y agua con gas.', price: 9500, photo: '1595981267035-7b04ca84a82d', tag: 'Nueva', time: '4 min' },
  malteada: { id: 'malteada', name: 'Malteada de chocolate', description: 'Helado artesanal, chocolate y crema batida.', price: 14900, photo: '1563805042-7684c019e1cb', time: '6 min' },
  brownie: { id: 'brownie', name: 'Brownie de Chocolate', description: 'Brownie artesanal acompañado de chocolate.', price: 10000, photo: '1606313564200-e75d5e30476c', tag: 'Más pedido', time: '5 min' },
  cheesecake: { id: 'cheesecake', name: 'Cheesecake de arándanos', description: 'Base de galleta, crema de queso y salsa de arándanos.', price: 13500, photo: '1533134242443-d4fd215305ad', time: '5 min' },
  galletas: { id: 'galletas', name: 'Galletas con chips', description: 'Tres galletas horneadas cada mañana con chocolate.', price: 7000, photo: '1499636136210-6f4ee915583e', time: '3 min' },
}

export const categories: Category[] = [
  { id: 'destacados', label: 'Destacados', products: ['aurora', 'pancakes', 'brownie', 'limonada', 'papas'] },
  { id: 'desayunos', label: 'Desayunos', products: ['huevos', 'aguacate', 'pancakes', 'francesas'] },
  { id: 'hamburguesas', label: 'Hamburguesas', products: ['aurora', 'clasica', 'doble', 'papas'] },
  { id: 'bebidas', label: 'Bebidas', products: ['limonada', 'naranja', 'latte', 'frutos', 'malteada'] },
  { id: 'postres', label: 'Postres', products: ['brownie', 'cheesecake', 'galletas'] },
]

export const restaurant = {
  name: 'Casa Aurora',
  heroPhoto: '1504674900247-0877df9cc836',
  tagline: 'Sabores que se disfrutan',
  description: 'Cocina casera con ingredientes frescos, desayunos todo el día y hamburguesas artesanales.',
  hours: 'Abierto · cierra 10:00 p. m.',
  domain: 'casaaurora.menu',
}

export const MENU_PATH = '/menu/casa-aurora'

export const cop = (n: number) => `$${n.toLocaleString('es-CO')}`
