// Datos generales de la marca. Cambia aquí textos que se repiten en todo el sitio.
export const SITE = {
  name: 'Andessa',
  tagline: 'Del Ande a tu mesa',
  currency: 'S/',
  waGreeting: 'Hola Andessa, quiero hacer este pedido:',
};

export const CATEGORIES = [
  { id: 'panetones', label: 'Panetones' },
  { id: 'bebidas', label: 'Bebidas' },
  { id: 'galletas', label: 'Galletas' },
  { id: 'despensa', label: 'Despensa' },
  { id: 'regalos', label: 'Regalos' },
] as const;

export const NAV = [
  { href: '/tienda/', label: 'Tienda' },
  { href: '/#historia', label: 'Historia' },
  { href: '/#como-pedir', label: 'Cómo pedir' },
];
